"use client";

import { useEffect, useRef, useState } from "react";

export function CopyPage({ markdown }: { markdown: string }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      timeout.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Page copied" : "Copy page as Markdown"}
      title="Copy page as Markdown"
      className="fixed right-4 top-4 z-20 grid size-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-accent sm:right-8 sm:top-8"
    >
      <svg aria-hidden viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        {copied
          ? <path d="m5 12.5 4.5 4.5L19 7.5" />
          : <path d="M9 9h9a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 18 21H9a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 9 9ZM4.5 15V5A1.5 1.5 0 0 1 6 3.5h10" />}
      </svg>
    </button>
  );
}
