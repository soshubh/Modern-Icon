"use client";

import { useRef, useState } from "react";
import { useLoop, useVisibleMotion } from "@/components/useLoop";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { useIconState } from "@/components/useIconState";
import { ICONS } from "@/lib/icons";
import { Guides } from "./Guides";
import styles from "./DesignProcess.module.css";

const clock = ICONS.find(icon => icon.slug === "clock")!;

function ShapeDemo({ playing }: { playing: boolean }) {
  return (
    <div className="relative size-24">
      <Guides />
      <AnimatedIcon icon={clock} size={96} className={`relative text-accent ${playing ? styles.draw : ""}`} />
    </div>
  );
}

function FillDemo({ playing }: { playing: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <AnimatedIcon icon={clock} size={80} />
      <AnimatedIcon icon={clock} size={80} active={!playing} className="text-accent" />
    </div>
  );
}

function PivotDemo({ playing }: { playing: boolean }) {
  const { state, handlers } = useIconState(clock.clickMs);
  return (
    <button {...handlers} type="button" aria-label="Rotate clock hands" className="relative cursor-pointer rounded-full focus-visible:outline-accent">
      <AnimatedIcon icon={clock} size={96} state={playing && state === "idle" ? "click" : state} />
      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute inset-0 size-full text-accent">
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <path d="M12 6a6 6 0 0 1 6 6m-1.5-1.5L18 12l1.5-1.5" fill="none" stroke="currentColor" strokeWidth=".45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function ReminderDemo({ playing }: { playing: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const { state, handlers } = useIconState(clock.clickMs);
  return (
    <button
      {...handlers}
      type="button"
      aria-pressed={enabled}
      onClick={() => setEnabled(value => !value)}
      className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-medium hover:text-accent focus-visible:outline-accent aria-pressed:bg-accent/10 aria-pressed:text-accent"
    >
      <AnimatedIcon icon={clock} state={playing && state === "idle" ? "click" : state} active={enabled} />
      Reminder
    </button>
  );
}

const steps = [
  {
    title: "Draw the shape",
    Demo: ShapeDemo,
    copy: "Build a recognizable silhouette with circles, lines and simple paths. Compare it with nearby icons at 16 and 24 pixels.",
  },
  {
    title: "Define the fill",
    Demo: FillDemo,
    copy: "Choose which parts stay solid and which become cutouts. Check both styles on light and dark backgrounds.",
  },
  {
    title: "Set the pivot",
    Demo: PivotDemo,
    copy: "Group the parts that move together. Place the pivot where they naturally turn, like the center of a clock or the hinge of a lid.",
  },
  {
    title: "Test in context",
    Demo: ReminderDemo,
    copy: "Give the button a label and a larger target than the icon. Test it with a pointer, a keyboard and reduced motion.",
  },
];

export function DesignProcess() {
  const sequence = useRef<HTMLOListElement>(null);
  const visible = useVisibleMotion(sequence);
  const tick = useLoop(visible, 1200);
  const step = visible ? tick % steps.length : null;

  return (
    <section aria-labelledby="process-title" className="pt-(--section-space)">
      <h2 id="process-title" className="text-2xl font-semibold tracking-tight">Designing a new icon</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">Start with a shape people recognize at rest. The clock shows how fill, motion and context build on that shape.</p>
      <ol ref={sequence} className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
        {steps.map(({ title, copy, Demo }, index) => (
          <li key={title} aria-current={step === index ? "step" : undefined} className="group">
            <div className="grid h-28 place-items-center">
              <Demo playing={index === 1 ? step === 0 : step === index} />
            </div>
            <h3 className="mt-6 font-medium tracking-tight motion-safe:transition-colors group-aria-[current=step]:text-accent">
              {title}
            </h3>
            <p className="mt-2 text-pretty text-sm leading-6 text-muted">{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
