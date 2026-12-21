"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#library", label: "Icons" },
  { href: "/documentation", label: "Doc" },
  { href: "/iconography", label: "Iconography" },
  { href: "/create", label: "Create" },
  { href: "/mcp", label: "MCP" },
  { href: "/changelog", label: "Changelog" },
];

export function SiteNav() {
  const path = usePathname();

  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label="Resources"
      className="text-sm font-medium sm:relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="resource-links"
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-full bg-surface hover:bg-surface-2 focus-visible:outline-accent sm:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
      <div
        id="resource-links"
        className={`absolute inset-x-4 top-full max-h-[calc(100dvh-var(--mobile-header-height)-1rem)] flex-col overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-surface p-2 shadow-lg sm:static sm:max-h-none sm:overflow-visible sm:flex sm:flex-row sm:gap-6 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none ${open ? "flex" : "hidden"}`}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={path === href.split(/[?#]/)[0] ? "page" : undefined}
            className="rounded-xl px-3 py-3 hover:bg-surface-2 sm:px-0 sm:hover:bg-transparent transition-colors hover:text-accent focus-visible:outline-accent aria-[current=page]:text-accent"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
