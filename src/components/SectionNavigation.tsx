"use client";

import { useEffect, useState, type ReactNode } from "react";

export type SectionLink = { id: string; title: string; isNew?: boolean };

export function NewBadge() {
  return <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">New</span>;
}

export function SectionNavigation({ sections, children }: {
  sections: readonly SectionLink[];
  children?: ReactNode;
}) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const elements = sections.flatMap(({ id }) => {
        const element = document.getElementById(id);
        return element ? [{ id, element }] : [];
      });
      if (!elements.length) return;
      const marker = Math.min(120, window.innerHeight * 0.25);
      let current = elements[0].id;
      for (const { id, element } of elements) {
        if (element.getBoundingClientRect().top <= marker) current = id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = elements[elements.length - 1].id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sections]);

  const links = (
    <div className="space-y-1 border-l border-line-strong">
      {sections.map(({ id, title, isNew }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
          className={`-ml-px block border-l-2 py-2 pl-4 transition-colors focus-visible:outline-2 focus-visible:outline-accent ${active === id ? "border-accent font-medium text-accent" : "border-transparent text-muted hover:text-foreground"}`}>
          {title}{isNew && <span className="ml-2 hidden md:inline-flex"><NewBadge /></span>}
        </a>
      ))}
    </div>
  );

  return (
    <>
    <details className="text-sm md:hidden">
      <summary className="cursor-pointer font-semibold">On this page</summary>
      <div className="mt-3">{links}</div>
    </details>
    <nav aria-label="On this page" className="sticky top-[calc(var(--header-height)+1rem)] hidden max-h-[calc(100vh-var(--header-height)-2rem)] overflow-y-auto text-sm md:block">
      <h2 className="mb-4 font-semibold">On this page</h2>
      {links}
      {children}
    </nav>
    </>
  );
}
