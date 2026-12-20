export const GRID_ICON_SIZE = 32;

export function Segmented<T extends string>({
  value,
  options,
  stretch = false,
  onChange,
}: {
  value: T;
  stretch?: boolean;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex rounded-full bg-surface p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`rounded-full ${stretch ? "h-10 flex-1" : "px-3.5 py-1.5"} text-[13px] font-medium transition-colors ${
            value === o.id ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function StrokeControl({ value, onChange }: { value: number; onChange: (width: number) => void }) {
  const min = 1;
  const max = 2.5;
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <input
      aria-label="Stroke width"
      type="range"
      min={min}
      max={max}
      step={0.25}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      style={{ "--progress": `${progress}%` } as React.CSSProperties}
      className="stroke-slider h-10 min-w-0 cursor-pointer justify-self-stretch rounded-full accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    />
  );
}
