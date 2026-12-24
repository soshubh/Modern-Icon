"use client";

import { useActionIcon } from "./useActionIcon";
import { useEffect, useRef, useState } from "react";

export function InstallSnippet({ value, label = "Copy installation text", compact = false, title }: {
  value: string;
  label?: string;
  compact?: boolean;
  title?: string;
}) {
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
      {title ? (
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface">
          <div className="flex items-center justify-between gap-2 border-b border-line px-4">
            <span className="min-w-0 font-mono text-xs break-all text-muted">{title}</span>
            <button type="button" {...action.handlers} onClick={copy} aria-label={label}
              className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-muted hover:bg-surface-2 hover:text-accent focus-visible:outline-accent">
              {action.glyph}
            </button>
          </div>
          <pre className="bg-background p-4 font-mono text-sm leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] select-all"><code>
            <SetupCode value={value} />
          </code></pre>
        </div>
      ) : compact && status !== "manual" ? (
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

function SetupCode({ value }: { value: string }) {
  if (value.startsWith("{")) {
    return value.split(/("[^"]+"(?=\s*:)|"[^"]+")/g).map((part, i, parts) => {
      const isKey = parts[i + 1]?.startsWith(":");
      return i % 2 ? <span key={i} className={isKey ? "text-code-key" : "text-code-value"}>{part}</span> : part;
    });
  }
  if (!/^(codex|claude) /.test(value)) return value;
  return value.split(/(\s+)/).map((word, i) => {
    const color = word.startsWith("-") ? "text-code-key"
      : word === "add" ? "text-code-action"
      : i === 0 || word === "npx" ? "text-code-value" : "";
    return color ? <span key={i} className={color}>{word}</span> : word;
  });
}
