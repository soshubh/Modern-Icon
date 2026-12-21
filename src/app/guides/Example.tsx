"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { useIconState } from "@/components/useIconState";
import type { IconDef } from "@/lib/icons";

export function Example({ icon }: { icon: IconDef }) {
  const [active, setActive] = useState(false);
  const { state, handlers } = useIconState(icon.clickMs);
  return (
    <div className="grid min-w-0 gap-2 text-center">
      <button type="button" {...handlers} aria-label={`Fill ${icon.name}`} aria-pressed={active}
        className="grid h-28 place-items-center rounded-2xl bg-surface hover:bg-surface-2 focus-visible:outline-accent aria-pressed:text-accent"
        onClick={() => setActive(value => !value)}>
        <AnimatedIcon icon={icon} state={state} active={active} size={40} aria-hidden="true" />
      </button>
      <Link className="text-sm text-foreground hover:text-accent focus-visible:text-accent hover:underline" href={`/icons/${icon.slug}`}>{icon.name} ↗</Link>
    </div>
  );
}
