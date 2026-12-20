"use client";

import { useEffect, useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { ICONS } from "@/lib/icons";
import type { IconDef, Variant } from "@/lib/icon-model";

type Look = "outline" | "filled" | "active";

export type Demo = {
  slug: string;
  look?: Look;
  label?: string;
  /** Replaces every click animation with one borrowed keyframe, to show generic motion. */
  borrow?: string;
};

function withBorrowedMotion(icon: IconDef, click: string): IconDef {
  return {
    ...icon,
    root: { ...icon.root, click },
    parts: icon.parts.map(part => ({ ...part, click: undefined })),
  };
}

function Tile({ slug, look = "outline", label, borrow }: Demo) {
  const base = ICONS.find(icon => icon.slug === slug);
  const [playing, setPlaying] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPlaying(0), 900);
    return () => clearTimeout(timer);
  }, [playing]);
  if (!base) return null;
  const icon = borrow ? withBorrowedMotion(base, borrow) : base;
  const variant: Variant = look === "filled" ? "filled" : "outline";
  return (
    <button
      type="button"
      onClick={() => setPlaying(Date.now())}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      aria-label={`Play ${label ?? base.name}`}
      className="group flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-line-strong bg-surface p-5 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
    >
      <AnimatedIcon
        key={playing}
        icon={icon}
        variant={variant}
        active={look === "active" ? true : undefined}
        state={playing ? "click" : hover ? "hover" : "idle"}
        size={56}
        className="text-foreground"
      />
      <span>{label ?? base.name}</span>
    </button>
  );
}

export function IconDemo({ items, caption }: { items: Demo[]; caption?: string }) {
  return (
    <figure className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map(item => <Tile key={`${item.slug}-${item.look}-${item.label}-${item.borrow}`} {...item} />)}
      </div>
      {caption && <figcaption className="text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
