"use client";

import { useActionIcon } from "./useActionIcon";
import { useEffect, useRef, useState } from "react";

export function InstallSnippet({ value, label = "Copy installation text", compact = false }: { value: string; label?: string; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const action = useActionIcon(status === "copied" ? "check" : "copy", "standalone");

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="space-y-1">
      {compact && status !== "manual" ? (
        <button type="button" {...action.handlers} onClick={copy} className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-line-strong bg-surface px-4 text-sm font-medium hover:border-accent focus-visible:outline-accent">
          {status === "copied" ? "Copied" : label}
          {action.glyph}
        </button>
      ) : <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-surface pl-4 pr-1">
        <code className="min-w-0 flex-1 whitespace-pre-wrap select-all break-all py-3 font-mono text-sm">{value}</code>
        <button type="button" {...action.handlers} onClick={copy} aria-label={label}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-accent hover:bg-accent/10 focus-visible:outline-accent">
          {action.glyph}
        </button>
      </div>}
      <span role="status" className={status === "manual" ? "text-xs text-muted" : "sr-only"}>
        {status === "copied" ? "Copied" : status === "manual" ? "Select the text to copy it manually." : ""}
      </span>
    </div>
  );
}
