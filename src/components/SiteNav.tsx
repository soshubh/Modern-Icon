"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/iconography", label: "Iconography" },
  { href: "/ai?view=documentation", label: "Documentation" },
  { href: "/#library", label: "Icons" },
];

export function SiteNav() {
  const path = usePathname();

  return (
    <nav aria-label="Resources" className="flex gap-3 whitespace-nowrap text-xs font-medium min-[375px]:text-sm sm:gap-6">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href.split(/[?#]/)[0] ? "page" : undefined}
          className="py-3 transition-colors hover:text-accent focus-visible:outline-accent aria-[current=page]:text-accent"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
