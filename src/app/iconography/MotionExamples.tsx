"use client";

import { useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { useIconState } from "@/components/useIconState";
import { ICONS, type IconDef } from "@/lib/icons";

function Example({ icon, weight }: { icon: IconDef; weight: number }) {
  const [active, setActive] = useState(false);
  const { state, handlers } = useIconState(icon.clickMs);
  return (
    <button
      {...handlers}
      onClick={() => setActive(!active)}
      aria-label={`${icon.name} ${icon.fill?.type ?? "liquid"} fill`}
      aria-pressed={active}
      className="grid justify-items-center gap-3 rounded-xl px-3 py-4 transition-colors hover:bg-surface aria-pressed:text-accent"
    >
      <AnimatedIcon icon={icon} size={40} strokeWidth={weight} state={state} active={active} />
      <span className="text-xs capitalize">{icon.fill?.type ?? "liquid"}</span>
    </button>
  );
}

const examples = {
  liquid: ICONS.find(item => item.slug === "bookmark")!,
  bloom: ICONS.find(item => item.slug === "star")!,
  sweep: ICONS.find(item => item.slug === "send")!,
};

export function MotionExamples({ icon, weight }: { icon: IconDef; weight: number }) {
  const pattern = icon.fill?.type ?? "liquid";
  return Object.entries(examples).map(([type, example]) => (
    <Example key={type} icon={type === pattern ? icon : example} weight={weight} />
  ));
}
