import { DEFAULT_STROKE } from "@/lib/icons";

const descriptions = {
  grid: "Each small square is one SVG unit.",
  stroke: `The highlighted band is ${DEFAULT_STROKE} units thick.`,
  caps: "The two ends and the bend round off the stroke.",
  axes: "The axes meet at (12, 12).",
  optical: "Search centers its lens at (11, 11) to balance the handle.",
  circle: "Example only. The circle shows a reference diameter.",
  boxes: "Example only. Compare the square, wide and tall outlines.",
  diagonals: "Example only. Both diagonals cross the grid at 45°.",
  radius: "Mail’s outer path turns through a three-unit radius.",
  safe: "The inner square leaves two units clear on each side.",
  spacing: "User has a 0.75-unit gap at the heaviest stroke.",
};

export type Guide = keyof typeof descriptions;

const corners = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <rect x="4" y="2" width="16" height="20" rx="2" />
  </>
);

function Detail({ guide }: { guide: Guide }) {
  switch (guide) {
    case "stroke":
      return (
        <>
          <path d="M4 12H20" strokeWidth={DEFAULT_STROKE} strokeLinecap="round" />
          <path d="M12 6V10.75M11.5 10.25l.5.5.5-.5M12 18V13.25M11.5 13.75l.5-.5.5.5" />
        </>
      );
    case "caps":
      return (
        <g strokeWidth={DEFAULT_STROKE} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9L12 16 19 9" className="text-foreground/35" stroke="currentColor" />
          <path d="M5 9l.5.5M11.5 15.5l.5.5.5-.5M18.5 9.5l.5-.5" />
        </g>
      );
    case "optical":
      return (
        <>
          <g strokeWidth={DEFAULT_STROKE} className="text-foreground/35" stroke="currentColor">
            <circle cx="11" cy="11" r="6.25" />
            <path d="M15.75 15.75L19.5 19.5" strokeLinecap="round" />
          </g>
          <path d="M11 2V20M2 11H20" strokeDasharray=".4 .3" />
          <circle cx="11" cy="11" r=".3" fill="currentColor" />
          <path d="M12 11.5v1M11.5 12h1" stroke="var(--foreground)" />
        </>
      );
    case "radius":
      return (
        <>
          <rect x="4" y="5.5" width="16" height="13" rx="3" stroke="var(--foreground)" opacity=".35" strokeWidth={DEFAULT_STROKE} />
          <path d="M4 8.5a3 3 0 0 1 3-3" strokeWidth={DEFAULT_STROKE} />
          <path d="M4 8.5H7V5.5" strokeDasharray=".3 .2" />
          <circle cx="7" cy="8.5" r=".2" fill="currentColor" />
        </>
      );
    case "spacing":
      return (
        <>
          <g stroke="var(--foreground)" opacity=".4" strokeWidth="2.5">
            <circle cx="12" cy="7.5" r="3" />
            <path d="M5.5 19.2c0-3.1 2.9-5.45 6.5-5.45s6.5 2.35 6.5 5.45a.8.8 0 0 1-.8.8H6.3a.8.8 0 0 1-.8-.8Z" />
          </g>
          <path d="M9 11.75h6M9 12.5h6M12 11.75v.75" />
        </>
      );
    default:
      return null;
  }
}

export function GuidePreview({ guide, name, reason, cycling }: { cycling: boolean; guide?: Guide; name?: string; reason?: string }) {
  const layers = [
    ["axes", <path key="axes" d="M0 12H24M12 0V24" strokeDasharray=".45 .25" />],
    ["circle", <circle key="circle" cx="12" cy="12" r="10" />],
    ["boxes", corners],
    ["diagonals", <path key="diagonals" d="M0 0L24 24M0 24L24 0" />],
    ["safe", <rect key="safe" x="2" y="2" width="20" height="20" />],
  ] as const;
  return (
    <figure id="guide-preview" className="sticky top-(--mobile-header-height) z-10 sm:top-0 flex items-center gap-4 bg-background py-4 md:static md:flex-col md:gap-6 md:py-0">
      <svg
        viewBox="-0.25 -0.25 24.5 24.5"
        className="size-24 shrink-0 text-accent sm:size-32 md:size-72"
        aria-label={guide ? descriptions[guide] : "Grid with centerlines, diagonals and keylines"}
        role="img"
        fill="none"
      >
        <defs>
          <pattern id="standards-unit" width="1" height="1" patternUnits="userSpaceOnUse">
            <path d="M0 1V0H1" stroke={guide === "grid" ? "currentColor" : "var(--foreground)"} strokeWidth=".13" />
          </pattern>
        </defs>
        <g data-guide="grid" className={`motion-safe:transition-opacity ${guide === "grid" ? "opacity-100" : guide ? "text-foreground opacity-10" : "text-foreground opacity-20"}`}>
          <rect width="24" height="24" fill="url(#standards-unit)" />
          <rect width="24" height="24" stroke="currentColor" strokeWidth=".1" />
        </g>
        {layers.map(([id, shape]) => (
          <g key={id} data-guide={id} stroke="currentColor" strokeWidth={guide === id ? .2 : .1}
            className={`motion-safe:transition-opacity ${guide === id ? "opacity-100" : guide ? "text-foreground opacity-15" : "opacity-60"}`}>
            {shape}
          </g>
        ))}
        {guide && <g stroke="currentColor" strokeWidth=".16"><Detail guide={guide} /></g>}
      </svg>
      <figcaption aria-live={cycling ? "off" : "polite"} aria-atomic="true" className="max-w-sm max-md:min-h-40 max-md:content-center md:min-h-28 md:text-center">
        <span className="block font-medium tracking-tight md:text-xl">{name ?? "Construction guides"}</span>
        <span className="mt-2 block text-xs leading-5 text-muted md:text-sm md:leading-6">
          {reason ?? "The grid sets the scale. The circles, boxes and diagonals show how different shapes can share the same visual weight."}
        </span>
      </figcaption>
    </figure>
  );
}
