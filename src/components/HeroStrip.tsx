"use client";

import { useState } from "react";
import { ICONS, type IconDef } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";
import { useIconState } from "./useIconState";
import { buttonIcon } from "./useActionIcon";

const HERO = ["home", "search", "bookmark", "bell", "user"]
  .map((slug) => ICONS.find((i) => i.slug === slug))
  .filter((i): i is IconDef => Boolean(i));

/** Selection stays put until the visitor chooses another destination. */
export function HeroStrip() {
  const [active, setPicked] = useState(0);

  return (
    <div
      role="group"
      aria-label="Animated navigation example"
      className="mt-5 flex w-fit max-w-full items-center gap-1 rounded-full bg-surface px-2 py-1 sm:gap-2"
    >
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
      className={`grid size-11 cursor-pointer select-none place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:transition-colors md:size-12 ${
        active ? "text-accent" : "text-muted hover:text-foreground"
      }`}
    >
      <AnimatedIcon icon={icon} variant="outline" state={state} active={active} {...buttonIcon.navigation} />
    </button>
  );
}
