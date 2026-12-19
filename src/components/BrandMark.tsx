"use client";

import { useEffect, useRef, useState } from "react";
import { ICONS } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";

const marks = ["sun", "heart", "bookmark", "star", "camera", "cloud"].map(
  slug => ICONS.find(icon => icon.slug === slug)!,
);

export function BrandMark() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setPlaying(motion.matches && !document.hidden);
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const svg = useRef<SVGSVGElement>(null);
  const [{ index, pending, automatic }, setRotation] = useState({ index: 0, pending: 0, automatic: false });
  const manual = pending > 0;
  const icon = marks[index];

  useEffect(() => {
    if (manual) {
      // Wait for every moving part, including icons with different animation lengths.
      let cancelled = false;
      const animations = svg.current?.getAnimations({ subtree: true }) ?? [];
      Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
        if (!cancelled) {
          setRotation(previous => ({
            index: (previous.index + 1) % marks.length,
            pending: previous.pending - 1,
            automatic: false,
          }));
        }
      });
      return () => { cancelled = true; };
    }

    if (!playing) return;
    const timer = window.setTimeout(() => {
      setRotation(previous => previous.pending ? previous : {
        index: (previous.index + 1) % marks.length,
        pending: 0,
        automatic: true,
      });
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [index, manual, playing]);

  return (
    <button
      type="button"
      aria-label="Show next logo icon"
      className="-mx-2 grid size-11 cursor-pointer place-items-center text-accent focus-visible:outline-accent"
      onClick={() => setRotation(previous => ({ ...previous, pending: previous.pending + 1 }))}
    >
      <AnimatedIcon
        key={`${icon.slug}-${manual}`}
        svgRef={svg}
        icon={icon}
        variant="filled"
        size={28}
        state={manual || automatic ? "click" : "idle"}
      />
    </button>
  );
}
