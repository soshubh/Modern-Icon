"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { packages } from "@/lib/guide";

export function HeroInstall({ options }: { options: typeof packages }) {
  const [framework, setFramework] = useState("React");
  const pkg = options.find(option => option.framework === framework) ?? options[0];
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(pkg.install);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-col items-start gap-2 min-[28rem]:flex-row min-[28rem]:items-center">
        <label className="relative flex items-center">
          <select
            aria-label="Install framework"
            value={framework}
            onChange={event => {
              setFramework(event.target.value);
              setStatus("idle");
            }}
            className="h-11 cursor-pointer appearance-none rounded-full bg-surface pl-4 pr-9 text-sm font-medium hover:bg-surface-2 focus-visible:outline-accent"
          >
            {options.map(option => <option key={option.name}>{option.framework}</option>)}
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-3 size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </label>
        <div className="flex w-full max-w-80 items-center justify-between rounded-full border border-line-strong bg-surface pl-4">
          <code className="select-all text-xs sm:text-sm">{pkg.install}</code>
          <button type="button" aria-label="Copy install command" onClick={copy}
            className="ml-1 grid size-11 cursor-pointer place-items-center rounded-full text-accent hover:bg-accent/10 focus-visible:outline-accent">
            <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {status === "copied" ? <path d="m4 12 5 5L20 6" /> : <><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>}
            </svg>
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
        <a href={pkg.npmUrl} className="text-accent hover:underline">npm v{pkg.version} ↗</a>
        <span>{pkg.gzipKB} KB gzip · {pkg.framework === "Web" ? "Full catalog" : "Heart + styles"}</span>
        <Link href="/documentation#install" className="hover:text-foreground hover:underline">Install guide</Link>
      </div>
      <span role="status" className={status === "manual" ? "block text-xs text-muted" : "sr-only"}>
        {status === "copied" ? "Command copied" : status === "manual" ? "Select the command to copy it manually." : ""}
      </span>
    </div>
  );
}
