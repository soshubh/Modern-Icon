"use client";

import { useState } from "react";

export function Introduction() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-5 max-w-2xl font-sans text-lg font-light leading-relaxed text-foreground/75">
      <p>
        In UI design, iconography is the system of symbols an interface uses to communicate actions, objects and states.
        A bookmark represents saving a page. Filling it in tells you the page is saved.
      </p>
      <div id="iconography-introduction" hidden={!expanded} className="mt-4 space-y-4">
        <p>
          Think of the signs in an airport. A suitcase marks baggage claim, a train points you toward
          rail connections and an arrow tells you which way to walk. Each symbol carries a different
          message, but their shared style helps you recognize the next sign as part of the same system.
        </p>
        <p>
          The same principle applies to the controls in a mobile app and the assembly steps in a
          product manual. A brand can carry a recognizable style across screens, printed pages and
          physical spaces.
        </p>
        <p>
          Designers use grids to align shapes and keylines to balance how large different symbols
          appear. Consistent stroke widths and corner styles give the set a common look. These choices
          help people recognize actions, directions and ideas at a glance, often without reading a label.
        </p>
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="iconography-introduction"
        onClick={() => setExpanded(open => !open)}
        className="mt-2 cursor-pointer py-2 text-sm font-normal text-accent hover:underline focus-visible:outline-accent"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
