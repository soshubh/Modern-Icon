"use client";

import { useRef, useState } from "react";
import { ICONS, type IconDef } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";
import { useIconState } from "./useIconState";
import { useLoop, useVisibleMotion } from "./useLoop";

const HERO = ["home", "search", "bookmark", "bell", "user"]
  .map((slug) => ICONS.find((i) => i.slug === slug))
  .filter((i): i is IconDef => Boolean(i));

/** A bottom-navigation style bar: it cycles on its own until someone picks a tab. */
export function HeroStrip() {
  const [picked, setPicked] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const visible = useVisibleMotion(strip);
  const tick = useLoop(visible && picked === null, 2200);
  const active = picked ?? tick % HERO.length;

  return (
    <div ref={strip} role="group" aria-label="Animated navigation example" className="flex items-center gap-1 rounded-full bg-surface px-3 py-2 sm:gap-2">
      {HERO.map((icon, i) => (
        <HeroIcon key={icon.slug} icon={icon} active={i === active} onSelect={() => setPicked(i)} />
      ))}
    </div>
  );
}

function HeroIcon({ icon, active, onSelect }: { icon: IconDef; active: boolean; onSelect: () => void }) {
  const { state, handlers } = useIconState(icon.clickMs);

  return (
    <button
      {...handlers}
      onClick={onSelect}
      aria-label={icon.name}
      aria-pressed={active}
      className={`grid size-12 select-none place-items-center rounded-full transition-colors duration-300 md:size-14 ${
        active ? "text-accent" : "text-muted hover:text-foreground"
      }`}
    >
      <AnimatedIcon icon={icon} variant="outline" state={state} active={active} size={26} />
    </button>
  );
}
