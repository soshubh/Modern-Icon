"use client";

import { useEffect, useRef, useState } from "react";

export function CopyInstructions({ template }: { template: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(template.replaceAll("{{ORIGIN}}", location.origin));
      setStatus("copied");
      timeout.current = setTimeout(() => setStatus("ready"), 2200);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90">
        <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {status === "copied" ? <path d="m4 12 5 5L20 6" /> : <><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>}
        </svg>
        <span aria-live="polite">{status === "copied" ? "Instructions copied" : "Copy AI instructions"}</span>
      </button>
      {status === "manual" && (
        <p role="alert" className="basis-full text-sm text-muted">Clipboard unavailable. <a className="underline" href="/llms-full.txt">Open the raw text</a> and copy it manually.</p>
      )}
    </>
  );
}
