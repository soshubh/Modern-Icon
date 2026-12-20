"use client";

import { useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { GRID_ICON_SIZE, Segmented, StrokeControl } from "@/components/IconControls";
import { useIconState } from "@/components/useIconState";
import { DEFAULT_STROKE, ICONS, type IconDef, type Variant } from "@/lib/icons";
import { IconDetails } from "./IconDetails";
import { Guides } from "./Guides";

export function Construction() {
  const [icon, setIcon] = useState(() => ICONS.find(item => item.slug === "camera")!);
  const [variant, setVariant] = useState<Variant>("outline");
  const [weight, setWeight] = useState(DEFAULT_STROKE);
  return (
    <>
      <Viewer icon={icon} variant={variant} weight={weight} setIcon={setIcon} setVariant={setVariant} setWeight={setWeight} />
      <IconDetails icon={icon} variant={variant} weight={weight} />
    </>
  );
}

function IconChoice({ icon, selected, onSelect }: {
  icon: IconDef;
  selected: boolean;
  onSelect: () => void;
}) {
  const { state, handlers } = useIconState(icon.clickMs);

  return (
    <button
      {...handlers}
      type="button"
      aria-label={icon.name}
      title={icon.name}
      aria-pressed={selected}
      onClick={onSelect}
      className="grid h-11 cursor-pointer place-items-center rounded-xl transition-colors hover:bg-surface-2 focus-visible:outline-accent aria-pressed:bg-accent/10 aria-pressed:text-accent"
    >
      <AnimatedIcon icon={icon} state={state} active={selected} size={GRID_ICON_SIZE} />
    </button>
  );
}

const PICKER_SLOTS = 24;
const pages: IconDef[][] = [];
for (let start = 0; start < ICONS.length;) {
  const available = PICKER_SLOTS - Number(start > 0);
  const count = ICONS.length - start >= available ? available - 1 : available;
  pages.push(ICONS.slice(start, start + count));
  start += count;
}

function PageArrow({ back = false, onNavigate }: { back?: boolean; onNavigate: () => void }) {
  const label = back ? "Previous icons" : "Next icons";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={event => {
        event.currentTarget.parentElement?.focus({ preventScroll: true });
        onNavigate();
      }}
      className="group grid h-11 cursor-pointer place-items-center rounded-xl text-accent transition-colors hover:bg-accent/10 focus-visible:outline-accent"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={DEFAULT_STROKE}
        strokeLinecap="round" strokeLinejoin="round"
        className={`size-6 motion-safe:transition-transform motion-safe:group-active:scale-90 ${back ? "rotate-180 motion-safe:group-hover:-translate-x-1" : "motion-safe:group-hover:translate-x-1"}`}>
        <path d="M4 12h16m-7-7 7 7-7 7" />
      </svg>
    </button>
  );
}

function Viewer({ icon, variant, weight, setIcon, setVariant, setWeight }: {
  icon: IconDef;
  variant: Variant;
  weight: number;
  setIcon: (icon: IconDef) => void;
  setVariant: (variant: Variant) => void;
  setWeight: (weight: number) => void;
}) {
  const [page, setPage] = useState(0);
  const { state, handlers, setState } = useIconState(icon.clickMs);

  return (
    <section aria-label="Icon construction" className="mt-[calc(2*var(--section-space))] mb-(--section-space) grid gap-8 md:grid-cols-2 md:gap-16">
      <button
        {...handlers}
        type="button"
        aria-label={`Animate ${icon.name}`}
        className="relative aspect-square w-full max-w-72 cursor-pointer place-self-center text-accent focus-visible:outline-accent"
      >
        <Guides />
        <AnimatedIcon icon={icon} state={state} variant={variant} strokeWidth={weight} className="relative size-full" />
      </button>
      <div className="flex flex-col gap-6">
        <div className="flex w-full items-baseline justify-between gap-4 text-left" aria-live="polite">
          <h2 className="text-xl font-semibold tracking-tight">{icon.name}</h2>
          <p className="text-right text-sm leading-6 text-muted">
            <span className="sr-only">Search terms: </span>{icon.tags.join(", ")}
          </p>
        </div>
        <div role="group" aria-label="Choose an icon" tabIndex={-1}
          className="grid grid-cols-6 grid-rows-4 gap-1 focus-visible:outline-accent">
          <span className="sr-only" role="status">Page {page + 1} of {pages.length}</span>
          {page > 0 && <PageArrow back onNavigate={() => setPage(page - 1)} />}
          {pages[page].map(item => (
            <IconChoice
              key={item.slug}
              icon={item}
              selected={item === icon}
              onSelect={() => { setState("idle"); setIcon(item); }}
            />
          ))}
          {page + 1 < pages.length && <PageArrow onNavigate={() => setPage(page + 1)} />}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-3 border-t border-line-strong pt-5 text-sm">
          <span>Style</span>
          <Segmented value={variant} onChange={setVariant} options={[{ id: "outline", label: "Outline" }, { id: "filled", label: "Filled" }]} />
          <span>Stroke <span className="ml-1 font-mono text-muted">{weight.toFixed(2)}</span></span>
          <div className="grid px-1 [contain:inline-size]">
            <StrokeControl value={weight} onChange={setWeight} />
          </div>
        </div>
      </div>
    </section>
  );
}
