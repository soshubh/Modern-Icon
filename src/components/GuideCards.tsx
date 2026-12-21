"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatedIcon } from "./AnimatedIcon";
import { ICONS } from "@/lib/icons";

const guides = [
  { href: "/guides", icon: "folder", title: "All guides", text: "Explore icon design, motion and accessibility." },
  { href: "/iconography", icon: "image", title: "What is iconography?", text: "See how icons convey meaning at a glance." },
  { href: "/iconography#construction-guides", icon: "grid", title: "Design an icon set", text: "Use grids and strokes to keep icons consistent." },
  { href: "/create", icon: "edit", title: "Interactive SVG icons", text: "Animate an SVG icon on hover, press or click." },
];

function GuideCard({ href, icon, title, text }: typeof guides[number]) {
  const [hover, setHover] = useState(false);
  const def = ICONS.find(item => item.slug === icon);
  return (
    <Link
      href={href}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent"
    >
      {def && <AnimatedIcon icon={def} state={hover ? "hover" : "idle"} size={24} className="text-accent" />}
      <span className="space-y-1.5">
        <span className="block font-medium">{title}</span>
        <span className="block text-pretty text-sm leading-5 text-muted">{text}</span>
      </span>
    </Link>
  );
}

export function GuideCards() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {guides.map(guide => <GuideCard key={guide.href} {...guide} />)}
    </div>
  );
}
