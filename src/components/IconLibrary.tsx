"use client";

import { useActionIcon } from "./useActionIcon";
import Link from "next/link";
import { searchIcons } from "@/lib/icon-search";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULT_STROKE, ICONS, type IconDef, type IconState, type Variant } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";
import { useIconState } from "./useIconState";
import { GRID_ICON_SIZE, Segmented, StrokeControl } from "./IconControls";
import { ColorPicker } from "./ColorPicker";
import { ExportControls, Select } from "./ExportControls";
import type { PreviewState } from "@/lib/export";
import { useLoop, useVisibleMotion } from "./useLoop";

type Preview = "live" | Exclude<IconState, "idle">;

// Leave room for the longest click animation (900ms) before each replay.
const REPLAY_MS = 1900;
const STAGGER_WINDOW_MS = 750;
const NEON = "#C8F560";

const PREVIEWS: { id: Preview; label: string }[] = [
  { id: "live", label: "Live" },
  { id: "hover", label: "Hover" },
  { id: "press", label: "Press" },
  { id: "click", label: "Click" },
];

export function IconLibrary() {
  const search = useActionIcon("search", "inline", "text-muted");
  const clear = useActionIcon("close");
  const [variant, setVariant] = useState<Variant>("outline");
  const [preview, setPreview] = useState<Preview>("live");
  const [selected, setSelected] = useState(ICONS[0].slug);
  const [query, setQuery] = useState("");
  const [color, setColor] = useState(NEON);
  const [strokeWidth, setStrokeWidth] = useState(DEFAULT_STROKE);
  const [look, setLook] = useState<PreviewState>("default");
  const library = useRef<HTMLElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const shortcut = useSyncExternalStore(noSubscription, platformShortcut, () => "⌘K");
  const visible = useVisibleMotion(library);
  const tick = useLoop(visible && preview === "click", REPLAY_MS);
  const replayKey = preview === "click" ? String(tick) : "live";
  const forced = preview === "live" ? undefined : preview;
  const results = useMemo(() => searchIcons(query), [query]);

  const selectedIcon = results.find(icon => icon.slug === selected) ?? results[0];
  const stagger = Math.min(45, STAGGER_WINDOW_MS / Math.max(1, results.length - 1));

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      const field = searchField.current;
      if (!field || event.isComposing) return;
      const shortcut = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey;
      const typing = event.key.length === 1 && event.key !== " " && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable(document.activeElement);
      if (!shortcut && !typing) return;
      if (shortcut) event.preventDefault();
      field.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      field.focus({ preventScroll: true });
      if (shortcut) field.select();
    }
    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  function selectIcon(slug: string) {
    setSelected(slug);
    if (window.matchMedia("(width < 64rem)").matches) {
      requestAnimationFrame(() => {
        const panel = library.current?.querySelector("aside");
        panel?.focus({ preventScroll: true });
        panel?.scrollIntoView({ block: "start" });
      });
    }
  }

  function returnToGrid() {
    const choice = library.current?.querySelector<HTMLButtonElement>('button[title][aria-pressed="true"]');
    choice?.focus({ preventScroll: true });
    choice?.scrollIntoView({ block: "center" });
  }

  return (
    <section ref={library} aria-label="Icon library" className="mt-[var(--section-space)] sm:mt-[calc(2*var(--section-space))] grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
      <div>
        <div className="flex flex-wrap items-center gap-3 max-sm:justify-center sm:flex-nowrap">
          <div className="flex h-10 w-full items-center gap-2 rounded-full bg-surface px-4 focus-within:outline-2 focus-within:outline-accent sm:w-0 sm:min-w-0 sm:flex-1">
            {search.glyph}
            <input
              {...search.handlers}
              ref={searchField}
              aria-keyshortcuts="Meta+K Control+K"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search icons or keywords"
              aria-label="Search icons"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
            />
            {!query && (
              <kbd aria-hidden="true" className="shrink-0 rounded-md bg-surface-2 px-1.5 py-0.5 font-sans text-[0.6875rem] text-muted max-sm:hidden">{shortcut}</kbd>
            )}
            {query && (
              <button {...clear.handlers} onClick={() => setQuery("")} aria-label="Clear search" className="-mr-2 grid size-9 shrink-0 place-items-center rounded-full text-muted hover:text-foreground focus-visible:outline-accent">
                {clear.glyph}
              </button>
            )}
          </div>
          <Segmented value={preview} onChange={setPreview} options={PREVIEWS} />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 min-[390px]:grid-cols-4 sm:grid-cols-6">
          {!results.length && (
            <p role="status" className="col-span-full py-16 text-center text-sm text-muted">No icons found. Try a name like Heart or a keyword like love.</p>
          )}
          {results.map((icon, i) => (
            <IconCard
              key={icon.slug}
              icon={icon}
              variant={variant}
              forced={forced}
              replayKey={replayKey}
              delayMs={Math.round(i * stagger)}
              selected={icon === selectedIcon}
              onSelect={() => selectIcon(icon.slug)}
            />
          ))}
        </div>
      </div>
      {selectedIcon && (
        <InspectorPanel
          key={selectedIcon.slug}
          returnToGrid={returnToGrid}
          icon={selectedIcon}
          variant={variant}
          setVariant={setVariant}
          color={color}
          setColor={setColor}
          strokeWidth={strokeWidth}
          setStrokeWidth={setStrokeWidth}
          forced={forced}
          replayKey={replayKey}
          delayMs={0}
          look={look}
          setLook={setLook}
        />
      )}
    </section>
  );
}

function IconCard({
  icon,
  variant,
  forced,
  replayKey,
  delayMs,
  selected,
  onSelect,
}: {
  icon: IconDef;
  variant: Variant;
  forced?: IconState;
  replayKey: string;
  delayMs: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const { state, handlers } = useIconState(icon.clickMs);
  const shown = forced ?? state;

  return (
    <button
      {...handlers}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={icon.name}
      title={icon.name}
      className="flex h-24 min-w-0 cursor-pointer select-none flex-col items-center justify-center gap-2 rounded-2xl transition-colors hover:bg-surface-2 focus-visible:outline-accent aria-pressed:bg-accent/10 aria-pressed:text-accent"
    >
      <AnimatedIcon
        key={replayKey}
        icon={icon}
        variant={variant}
        state={shown}
        size={GRID_ICON_SIZE}
        delay={forced === "click" ? `${delayMs}ms` : undefined}
      />
      <span className={`max-w-full truncate px-2 text-xs ${selected ? "text-accent" : "text-muted"}`}>{icon.name}</span>
    </button>
  );
}

const STATES: { id: PreviewState; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "active", label: "Active" },
  { id: "disabled", label: "Disabled" },
  { id: "loading", label: "Loading" },
  { id: "success", label: "Success" },
  { id: "error", label: "Error" },
];

const COLORS = [
  { id: "#0A0A0B", swatch: "#0A0A0B", label: "Black" },
  { id: "#FFFFFF", swatch: "#FFFFFF", label: "White" },
  { id: NEON, swatch: NEON, label: "Neon" },
];

export function IconInspector({ icon }: { icon: IconDef }) {
  const [variant, setVariant] = useState<Variant>("outline");
  const [color, setColor] = useState(NEON);
  const [strokeWidth, setStrokeWidth] = useState(DEFAULT_STROKE);
  const [look, setLook] = useState<PreviewState>("default");
  return <InspectorPanel icon={icon} variant={variant} setVariant={setVariant}
    color={color} setColor={setColor} strokeWidth={strokeWidth} setStrokeWidth={setStrokeWidth}
    replayKey={icon.slug} delayMs={0} look={look} setLook={setLook} />;
}

function InspectorPanel({
  returnToGrid,
  icon,
  variant,
  setVariant,
  color,
  setColor,
  strokeWidth,
  setStrokeWidth,
  forced,
  replayKey,
  delayMs,
  look,
  setLook,
}: {
  icon: IconDef;
  variant: Variant;
  look: PreviewState;
  setLook: (state: PreviewState) => void;
  returnToGrid?: () => void;
  setVariant: (v: Variant) => void;
  color: string;
  setColor: (c: string) => void;
  strokeWidth: number;
  setStrokeWidth: (n: number) => void;
  forced?: IconState;
  replayKey: string;
  delayMs: number;
}) {
  const { state, handlers } = useIconState(icon.clickMs);
  const shown = state === "idle" ? forced ?? state : state;
  const status = look === "loading" || look === "success" || look === "error" ? look : undefined;

  return (
    <aside aria-label="Icon preview" tabIndex={-1} className="min-w-0 scroll-mt-6 outline-none lg:sticky lg:top-[calc(var(--header-height)+1rem)]">
      {returnToGrid && <button type="button" onClick={returnToGrid} className="mb-4 text-sm font-medium text-accent hover:underline lg:hidden">Back to icons</button>}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight" aria-live="polite">{returnToGrid ? <Link href={`/icons/${icon.slug}`} className="hover:text-accent">{icon.name} ↗</Link> : "Customize"}</h2>
        <Segmented
          value={variant}
          onChange={setVariant}
          options={[
            { id: "outline", label: "Outline" },
            { id: "filled", label: "Filled" },
          ]}
        />
      </div>
      <button
        {...handlers}
        type="button"
        aria-label={`Interact with ${icon.name}`}
        className={`mt-6 grid h-44 w-full cursor-pointer select-none place-items-center rounded-2xl [background-image:radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-position:center] [background-size:16px_16px] focus-visible:outline-accent ${color === "#0A0A0B" ? "bg-foreground" : ""}`}
      >
        <AnimatedIcon
          key={replayKey}
          icon={icon}
          variant={variant}
          state={shown}
          active={look === "active" ? true : undefined}
          disabled={look === "disabled"}
          status={status}
          delay={state === "idle" && delayMs ? `${delayMs}ms` : undefined}
          size={128}
          strokeWidth={strokeWidth}
          color={color}
        />
      </button>
      <p className="mt-2 text-center text-xs text-muted">{icon.tags.join(", ")}</p>
      <div className="mt-6 space-y-3 border-t border-line-strong pt-5">
        <Field label="State">
          <div className="flex rounded-full bg-surface focus-within:ring-1 focus-within:ring-line-strong">
            <Select label="Preview state" value={look} onChange={setLook} options={STATES} fit />
          </div>
        </Field>
        <Field label="Color">
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c.id}
                onClick={() => setColor(c.id)}
                aria-pressed={color === c.id}
                aria-label={c.label}
                className={`size-6 cursor-pointer rounded-full inset-ring inset-ring-line-strong transition-transform hover:scale-110 ${
                  color === c.id ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""
                }`}
                style={{ background: c.swatch }}
              />
            ))}
            <ColorPicker value={color} onChange={setColor} selected={!COLORS.some((c) => c.id === color)} />
          </div>
        </Field>

        <Field label={`Stroke · ${strokeWidth.toFixed(2)}`}>
          <StrokeControl value={strokeWidth} onChange={setStrokeWidth} />
        </Field>
      </div>

      <ExportControls icon={icon} variant={variant} color={color} strokeWidth={strokeWidth} state={look} />
    </aside>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-muted">{label}</span>
      {children}
    </div>
  );
}

const noSubscription = () => () => {};
const platformShortcut = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K");
const isEditable = (element: Element | null) =>
  element instanceof HTMLElement && (element.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName));
