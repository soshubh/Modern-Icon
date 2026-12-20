"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./BrandMark";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  if (usePathname() === "/ai") return null;

  return (
    <header className="sticky top-0 z-50 -mx-4 flex h-(--mobile-header-height) shrink-0 items-center justify-between bg-background px-4 pt-[env(safe-area-inset-top)] sm:static sm:z-auto sm:mx-0 sm:h-auto sm:px-0 sm:py-5">
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <BrandMark />
        <Link href="/" className="whitespace-nowrap py-3 text-base font-semibold tracking-tight focus-visible:outline-accent">
          Modern Icon
        </Link>
      </div>
      <SiteNav />
    </header>
  );
}
