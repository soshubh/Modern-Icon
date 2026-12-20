"use client";

import { useEffect, useRef, useState } from "react";

export function CopyAiText() {
  const [content, setContent] = useState<string>();
  const [status, setStatus] = useState<"loading" | "ready" | "copied" | "error">("loading");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/ai.txt", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Unable to load AI reference");
        return response.text();
      })
      .then(text => {
        setContent(text);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => {
      controller.abort();
      clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    if (!content) return;
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(content);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("ready"), 2200);
    } catch {
      setStatus("error");
    }
  }

  return (
    <button type="button" onClick={copy} disabled={!content}
      className="flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-xs sm:gap-2 sm:px-3 font-medium text-foreground transition-colors hover:bg-surface-2 focus-visible:outline-accent disabled:opacity-50">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {status === "copied" ? <path d="m4 12 5 5L20 6" /> : <><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" /></>}
      </svg>
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy for AI"}</span>
    </button>
  );
}
