"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const guides = [
  { href: "/iconography", label: "Iconography" },
  { href: "/create", label: "Create an icon" },
];

const links = [
  { href: "/mcp", label: "MCP" },
  { href: "/figma", label: "Figma" },
  { href: "/changelog", label: "Changelog" },
];

export function SiteNav() {
  const path = usePathname();

  const [open, setOpen] = useState(false);
  const [designOpen, setDesignOpen] = useState(false);
  const designTrigger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function closeAll() {
    setDesignOpen(false);
    setOpen(false);
  }

  useEffect(() => {
    if (!open && !designOpen) return;
    function dismiss(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) closeAll();
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, designOpen]);

  function renderLink({ href, label }: typeof links[number]) {
    return (
      <Link
        key={href}
        href={href}
        onClick={closeAll}
        aria-current={path === href.split("#")[0] ? "page" : undefined}
        className="rounded-xl px-3 py-3 hover:bg-surface-2 sm:px-0 sm:hover:bg-transparent transition-colors hover:text-accent focus-visible:outline-accent aria-[current=page]:text-accent"
      >
        {label}
      </Link>
    );
  }

  return (
    <nav
      ref={nav}
      aria-label="Resources"
      className="text-sm font-medium sm:relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeAll();
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (designOpen) {
          setDesignOpen(false);
          designTrigger.current?.focus();
        } else if (open) {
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
        onClick={() => open ? closeAll() : setOpen(true)}
        className="grid size-11 place-items-center rounded-full bg-surface hover:bg-surface-2 focus-visible:outline-accent sm:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
      <div
        id="resource-links"
        className={`absolute inset-x-4 top-full max-h-[calc(100dvh-var(--mobile-header-height)-1rem)] flex-col overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-surface p-2 shadow-lg sm:static sm:max-h-none sm:overflow-visible sm:flex sm:flex-row sm:gap-3 md:gap-6 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none ${open ? "flex" : "hidden"}`}
      >
        {renderLink({ href: "/#library", label: "Icons" })}
        {renderLink({ href: "/documentation", label: "Docs" })}
        {links.map(renderLink)}
        <div className="relative">
          <button
            ref={designTrigger}
            type="button"
            aria-expanded={designOpen}
            aria-controls="design-links"
            onClick={() => setDesignOpen(!designOpen)}
            className={`flex w-full items-center justify-between gap-1 rounded-xl px-3 py-3 transition-colors hover:bg-surface-2 hover:text-accent focus-visible:outline-accent sm:px-0 sm:hover:bg-transparent ${designOpen || guides.some(guide => guide.href === path) ? "text-accent" : ""}`}
          >
            Design
            <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 translate-y-px motion-safe:transition-transform ${designOpen ? "rotate-180" : ""}`}>
              <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div
            id="design-links"
            hidden={!designOpen}
            className="ml-5 border-l border-line-strong pl-2 sm:absolute sm:-right-3 sm:top-full sm:z-50 sm:ml-0 sm:w-48 sm:rounded-2xl sm:border sm:bg-surface sm:p-2 sm:shadow-lg"
          >
            {guides.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={closeAll}
                aria-current={path === href ? "page" : undefined}
                className="block rounded-xl px-3 py-3 transition-colors hover:bg-surface-2 hover:text-accent focus-visible:outline-accent aria-[current=page]:text-accent"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
