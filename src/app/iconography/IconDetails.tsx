import type { ReactNode } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { DEFAULT_STROKE, type IconDef, type Variant } from "@/lib/icons";
import { MotionExamples } from "./MotionExamples";
import { notes } from "./notes";

function Principle({ title, copy, children }: { title: string; copy: string; children: ReactNode }) {
  return (
    <section className="grid items-center gap-8 py-(--section-space) md:grid-cols-2 md:gap-16">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-3 leading-7 text-muted">{copy}</p>
      </div>
      <div className="flex items-end justify-around gap-2">{children}</div>
    </section>
  );
}

export function IconDetails({ icon, variant, weight }: { icon: IconDef; variant: Variant; weight: number }) {
  const detail = notes[icon.slug];
  const weights = [...new Set([1, DEFAULT_STROKE, weight, 2.5])].sort((a, b) => a - b);
  const pattern = icon.fill?.type ?? "liquid";

  return (
    <div role="group" aria-label={`${icon.name} examples`} className="divide-y divide-line-strong">
      <Principle
        title="Grid and scale"
        copy={`${icon.name} uses a 24 × 24 grid. At 24px, one unit equals one pixel. ${detail?.scale ?? "Compare the silhouette across sizes."}`}
      >
        {[16, 24, 32, 48].map(size => (
          <figure key={size} className="grid justify-items-center gap-4">
            <AnimatedIcon icon={icon} size={size} variant={variant} strokeWidth={weight} />
            <figcaption className="font-mono text-xs text-muted">{size}px</figcaption>
          </figure>
        ))}
      </Principle>
      <Principle
        title="Stroke and corners"
        copy={`The default stroke is ${DEFAULT_STROKE} units. ${detail?.stroke ?? "Round caps soften open ends and round joins smooth sharp turns."} Your chosen weight is highlighted.`}
      >
        {weights.map(value => (
          <figure key={value} aria-current={value === weight ? "true" : undefined} className="grid justify-items-center gap-4 aria-[current=true]:text-accent">
            <AnimatedIcon icon={icon} variant={variant} size={48} strokeWidth={value} />
            <figcaption className="font-mono text-xs">{value.toFixed(2)}</figcaption>
          </figure>
        ))}
      </Principle>
      <Principle
        title="Outline and fill"
        copy={`Both styles of ${icon.name} share the same paths and inherit the surrounding text color. ${detail?.fill ?? "Compare the two silhouettes on light and dark surfaces."}`}
      >
        {(["outline", "filled"] as const).map(style => (
          <figure key={style} className="grid justify-items-center gap-3">
            <div className="flex overflow-hidden rounded-xl border border-line-strong">
              <AnimatedIcon icon={icon} variant={style} strokeWidth={weight} size={36} className="m-2" />
              <div className="bg-accent p-2 text-background">
                <AnimatedIcon icon={icon} variant={style} strokeWidth={weight} size={36} />
              </div>
            </div>
            <figcaption className={`text-xs capitalize ${style === variant ? "text-accent" : "text-muted"}`}>{style}</figcaption>
          </figure>
        ))}
      </Principle>
      <Principle
        title="Motion and selection"
        copy={`${detail?.motion ?? "Press and release to play the animation."} Toggle ${icon.name} to see its ${pattern} fill, then compare the other two effects. Reduced motion skips the animation.`}
      >
        <MotionExamples key={icon.slug} icon={icon} weight={weight} />
      </Principle>
    </div>
  );
}
