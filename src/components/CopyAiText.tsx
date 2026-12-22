"use client";

import { useActionIcon } from "./useActionIcon";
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

  const action = useActionIcon(status === "copied" ? "check" : "copy", "inline", "text-accent");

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
    <button type="button" {...action.handlers} onClick={copy} disabled={!content}
      className="flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-xs sm:gap-2 sm:px-3 font-medium text-foreground transition-colors hover:bg-surface-2 focus-visible:outline-accent disabled:opacity-50">
      {action.glyph}
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy for AI"}</span>
    </button>
  );
}
