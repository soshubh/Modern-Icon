"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  if (usePathname() === "/ai") return null;

  return (
    <header className="flex items-center justify-between py-4 sm:py-5">
      <div className="flex items-center gap-1 sm:gap-2.5">
        <BrandMark />
        <Link href="/" className="py-3 text-sm font-semibold tracking-tight focus-visible:outline-accent sm:text-base">
          Modern Icon
        </Link>
      </div>
      <SiteNav />
    </header>
  );
}
