"use client";

import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 -mx-4 flex h-(--header-height) shrink-0 items-center justify-between bg-background px-4 pt-[env(safe-area-inset-top)] sm:mx-0 sm:px-0 isolate sm:before:absolute sm:before:inset-y-0 sm:before:left-1/2 sm:before:-z-10 sm:before:w-screen sm:before:-translate-x-1/2 sm:before:bg-background">
      <Link href="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-semibold tracking-tight focus-visible:outline-accent sm:gap-2.5">
        <BrandMark />
        <span>Modern Icon</span>
      </Link>
      <SiteNav />
    </header>
  );
}
