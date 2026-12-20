"use client";

import { useEffect, useState } from "react";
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

  const [index, setIndex] = useState(0);
  const [automatic, setAutomatic] = useState(false);
  const icon = marks[index];

  useEffect(() => {
    for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')) link.href = favicons[index];
  }, [index]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setIndex(previous => (previous + 1) % marks.length);
      setAutomatic(true);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  return (
    <span aria-hidden="true" className="-mx-2 grid size-11 place-items-center text-accent">
      <AnimatedIcon
        key={icon.slug}
        icon={icon}
        variant="filled"
        size={28}
        state={playing && automatic ? "click" : "idle"}
      />
    </span>
  );
}
