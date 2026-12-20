"use client";

import { useEffect, useRef, useState } from "react";
import { buildSvg } from "@/lib/export";
import { DEFAULT_STROKE } from "@/lib/icon-model";
import { ICONS } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";

const marks = ["heart", "sun", "bookmark", "star", "camera", "cloud"].map(
  slug => ICONS.find(icon => icon.slug === slug)!,
);

const favicons = marks.map(icon => {
  const glyph = buildSvg(icon, { variant: "filled", color: "#C8F560", strokeWidth: DEFAULT_STROKE });
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#0A0A0B"/>${glyph}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(tile)}`;
});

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
    for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')) link.href = favicons[index];
  }, [index]);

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
