"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PlatformMark, platformFormat } from "./PlatformMark";

export function PlatformPicker({ items, value, onChange }: {
  items: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  const listId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = items.findIndex(item => item.id === value);

  function focusOption(index: number) {
    root.current?.querySelectorAll<HTMLButtonElement>('[role="option"]')[index]?.focus();
  }

  useEffect(() => {
    if (!open) return;
    focusOption(selected);
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, selected]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div ref={root} className="relative w-full"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={trigger} type="button" aria-label={`Choose installation platform, ${items[selected].label}`}
        aria-expanded={open} aria-haspopup="listbox" aria-controls={listId}
        onClick={() => setOpen(!open)}
        onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className="flex min-h-12 w-full cursor-pointer items-center gap-2 rounded-3xl border border-line-strong bg-surface px-4 text-sm font-medium hover:bg-surface-2 focus-visible:outline-accent aria-expanded:bg-surface-2">
        <span className="mr-auto text-muted">Platform</span>
        <PlatformMark id={value} />
        {items[selected].label}
        <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-4 text-muted ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div id={listId} role="listbox" aria-label="Platform" hidden={!open}
        className="absolute top-full right-0 z-40 mt-2 max-h-[65dvh] w-full overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-surface-2 p-2 shadow-xl">
        <div aria-hidden="true" className="px-2 py-1 text-xs font-medium mr-auto text-muted">Platform</div>
        {items.map(({ id, label }, index) => (
          <button key={id} type="button" role="option" aria-selected={value === id} tabIndex={-1}
            onClick={() => { onChange(id); close(); }}
            onKeyDown={event => {
              const next: Record<string, number> = {
                ArrowDown: (index + 1) % items.length,
                ArrowUp: (index + items.length - 1) % items.length,
                Home: 0, End: items.length - 1,
              };
              if (event.key === "Escape") close();
              else if (event.key in next) {
                event.preventDefault();
                focusOption(next[event.key]);
              } else if (event.key.length === 1 && event.key !== " ") {
                const target = items.findIndex(item => item.label.toLowerCase().startsWith(event.key.toLowerCase()));
                if (target >= 0) focusOption(target);
              }
            }}
            className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-medium text-foreground/80 hover:bg-line focus-visible:bg-line focus-visible:outline-accent aria-selected:text-foreground sm:min-h-10">
            <span className={`size-1.5 rounded-full ${value === id ? "bg-accent shadow-[0_0_8px_var(--accent)]" : ""}`} />
            <PlatformMark id={id} />
            {label}
            <span className="ml-auto text-xs text-muted">{platformFormat(id)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
