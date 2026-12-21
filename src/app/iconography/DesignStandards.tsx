"use client";

import { useRef, useState } from "react";
import { useLoop, useVisibleMotion } from "@/components/useLoop";
import { GuidePreview, type Guide } from "./GuidePreview";
import { DEFAULT_STROKE, ICONS } from "@/lib/icons";

const statuses = {
  implemented: { label: "Implemented", symbol: "✓" },
  manual: { label: "Adjusted by eye", symbol: "◐" },
  partial: { label: "Partial", symbol: "◒" },
  flexible: { label: "Not standardized", symbol: "–" },
};

const principles: [Guide, string, keyof typeof statuses, string][] = [
  ["grid", "24 × 24 construction grid", "implemented",
    "Every SVG shares one canvas so icons scale together. Curves can fall between grid lines."],
  ["stroke", "Consistent stroke width", "implemented",
    `The default is ${DEFAULT_STROKE} units. Adjust the stroke to match the weight of nearby text.`],
  ["caps", "Rounded caps and joins", "implemented",
    "Round caps soften open ends. Round joins keep sharp corners from extending past the shape."],
  ["axes", "Horizontal and vertical centerlines", "implemented",
    "Both axes cross at 12 units, making uneven spacing and asymmetry easier to spot."],
  ["optical", "Optical alignment", "manual",
    "We shift the Search lens one unit up and left to balance the weight of its handle."],
  ["circle", "Circular keylines", "flexible",
    "A circle can look smaller than a square of the same width. We compare sizes by eye instead of fixing one diameter."],
  ["boxes", "Square and rectangular keylines", "flexible",
    "We fit the outline to the symbol. Mail needs a wide shape, while Bookmark needs a tall one."],
  ["diagonals", "Diagonal construction guides", "flexible",
    "Search has a 45° handle. A shallower fold in Mail leaves more room inside the envelope."],
  ["radius", "Corner radius scale", "partial",
    "Rounded rectangles use radii of 1.75, 3 or 5 units. We shape details like Camera’s raised top individually."],
  ["safe", "Safe area", "implemented",
    "At rest, a two-unit margin surrounds each icon, including strokes from 1 to 2.5 units. Motion can cross that margin."],
  ["spacing", "Minimum internal spacing", "partial",
    "We test gaps in User and Bell at the heaviest stroke. Other gaps get a visual check, with no shared minimum."],
];

export function DesignStandards() {
  const [hover, setHover] = useState<Guide>();
  const [focus, setFocus] = useState<Guide>();
  const [pinned, setPinned] = useState<Guide>();
  const explorer = useRef<HTMLDivElement>(null);
  const canCycle = useVisibleMotion(explorer);
  const manual = hover ?? focus ?? pinned;
  const cycling = canCycle && !manual;
  const tick = useLoop(cycling, 1000);
  const active = manual ?? (cycling ? principles[tick % principles.length][0] : undefined);
  const current = principles.find(([id]) => id === active);

  return (
    <section id="construction-guides" aria-labelledby="standards-heading" className="mt-(--section-space) scroll-mt-6 py-(--section-space)">
      <h2 id="standards-heading" className="text-2xl font-semibold tracking-tight">How to create a consistent icon set</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Start by listing the actions your interface needs. Give each action a distinct symbol.
        Draw a few contrasting shapes on the same grid, then compare them at the size people will use.
        A circle can look smaller than a square of equal width, so adjust their outlines until they feel balanced.
        Set a shared stroke weight and corner style before expanding the set.
      </p>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        See which rules we apply across all {ICONS.length} icons and where we adjust by eye.
        Select a principle to keep its guide in view.
      </p>
      <div ref={explorer} className="mt-10 grid items-start gap-6 md:grid-cols-2 md:items-center md:gap-16">
        <GuidePreview cycling={cycling} guide={active} name={current?.[1]} reason={current?.[3]} />
        <table aria-labelledby="standards-heading" className="w-full table-fixed text-left text-sm leading-5">
          <thead>
            <tr className="border-b border-line-strong text-xs text-muted">
              <th scope="col" className="pb-3 font-medium">Design principle</th>
              <th scope="col" className="w-32 pb-3 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {principles.map(([id, name, status]) => (
              <tr key={id} className="relative">
                <th scope="row" className="pr-3 font-medium">
                  <button
                    type="button"
                    aria-controls="guide-preview"
                    aria-pressed={pinned === id}
                    onPointerEnter={event => { if (event.pointerType !== "touch") setHover(id); }}
                    onPointerLeave={() => setHover(undefined)}
                    onFocus={event => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        setHover(undefined);
                        setFocus(id);
                      }
                    }}
                    onBlur={() => setFocus(undefined)}
                    onClick={() => setPinned(pinned === id ? undefined : id)}
                    onKeyDown={event => {
                      if (event.key === "Escape") {
                        setPinned(undefined);
                        setFocus(undefined);
                        setHover(undefined);
                      }
                    }}
                    className={`w-full cursor-pointer py-3.5 text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent motion-safe:transition-colors ${active === id ? "text-accent" : "text-foreground"}`}
                  >
                    {name}
                  </button>
                </th>
                <td className="text-right text-xs">
                  <span className={`inline-flex items-center gap-1.5 ${active === id ? "text-accent" : "text-muted"}`}>
                    <span aria-hidden="true" className={status === "implemented" ? "text-accent" : undefined}>{statuses[status].symbol}</span>
                    {statuses[status].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
