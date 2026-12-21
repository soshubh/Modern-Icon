"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { mobilePlatforms, packages } from "@/lib/guide";

function BundleSize({ pkg }: { pkg: (typeof packages)[number] }) {
  const id = useId();
  const container = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<"closed" | "preview" | "pinned">("closed");
  const open = mode !== "closed";

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setMode("closed");
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setMode("closed");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <span
      ref={container}
      className="relative -my-3"
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && !open) setMode("preview");
      }}
      onPointerLeave={() => {
        if (mode === "preview") setMode("closed");
      }}
    >
      <button
        type="button"
        aria-describedby={id}
        aria-expanded={open}
        onFocus={event => {
          if (event.currentTarget.matches(":focus-visible")) setMode("preview");
        }}
        onBlur={() => setMode("closed")}
        onClick={() => setMode(mode === "pinned" ? "closed" : "pinned")}
        className="flex h-11 cursor-pointer items-center gap-1 rounded-full px-1 hover:text-foreground focus-visible:outline-accent aria-expanded:text-accent"
      >
        {pkg.gzipKB} KB gzip
        <span className="sr-only">Bundle size details</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      </button>
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className="absolute top-full left-1/2 z-20 sm:top-auto sm:bottom-full w-64 max-w-[calc(100vw-3rem)] -translate-x-1/2 rounded-xl border border-line-strong bg-surface-2 px-4 py-3 leading-relaxed text-foreground shadow-lg"
      >
        {pkg.framework === "Web"
          ? "Compressed size of the full web component, including all icons and animation styles. Import individual icons for a smaller bundle."
          : `Compressed size of the Heart icon and its animation styles. Excludes the ${pkg.framework} runtime.`}
      </span>
    </span>
  );
}

export function HeroInstall({ options, previews }: {
  options: typeof packages;
  previews: (Omit<(typeof mobilePlatforms)[number], "setup"> & { guideHref: string })[];
}) {
  const [framework, setFramework] = useState("React");
  const pkg = options.find(option => option.framework === framework) ?? options[0];
  const preview = previews.find(item => item.id === framework);
  const install = preview?.install ?? pkg.install;
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function selectFramework(value: string) {
    clearTimeout(timer.current);
    setFramework(value);
    setStatus("idle");
  }

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(install);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), preview ? 6000 : 2000);
    } catch {
      setStatus("manual");
      timer.current = setTimeout(() => setStatus("idle"), 6000);
    }
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="relative">
        <select
          aria-label="Choose installation platform"
          value={framework}
          onChange={event => selectFramework(event.target.value)}
          className="w-full cursor-pointer appearance-none rounded-3xl border border-line-strong bg-surface py-3 pr-12 pl-4 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-accent"
        >
          {options.map(({ framework: id }) => <option key={id} value={id}>{id}</option>)}
          {previews.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      <div className="flex min-h-18 w-full items-center justify-between rounded-3xl border border-line-strong bg-surface pl-4">
        <code aria-live="polite" className={`min-w-0 select-all wrap-anywhere py-2 text-xs ${preview ? "" : "sm:text-sm"}`}>{install}</code>
        <button type="button" aria-label={preview ? `Copy ${preview.label} setup snippet` : "Copy install command"} onClick={copy}
          className="ml-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-accent hover:bg-accent/10 focus-visible:outline-accent">
          <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {status === "copied" ? <path d="m4 12 5 5L20 6" /> : <><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>}
          </svg>
        </button>
      </div>
      {preview ? (
        <div className="text-xs leading-relaxed text-muted">
          <div className="flex justify-between gap-2">
            <a href={preview.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">{preview.link}</a>
            {preview.href !== preview.guideHref && <Link href={preview.guideHref} target="_blank" rel="noopener noreferrer" className="text-foreground/75 hover:text-accent hover:underline">Install guide ↗</Link>}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted">
          <a href={pkg.npmUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">npm v{pkg.version} ↗</a>
          <BundleSize key={pkg.name} pkg={pkg} />
          <Link href="/documentation#install" target="_blank" rel="noopener noreferrer" className="text-foreground/75 hover:text-accent hover:underline">Install guide ↗</Link>
        </div>
      )}
      <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 top-[calc(env(safe-area-inset-top)+1rem)] z-50 ml-auto max-w-sm text-sm">
        {status !== "idle" && (
          <div className="space-y-1 rounded-2xl border border-line-strong bg-surface-2 p-4 shadow-lg">
            {status === "copied" ? (
              <>
                <p className="font-medium text-accent">{preview?.label ?? pkg.framework} · Copied</p>
                {preview && <p className="text-foreground/75">{preview.hint}</p>}
              </>
            ) : <p>Select the text to copy it manually.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
