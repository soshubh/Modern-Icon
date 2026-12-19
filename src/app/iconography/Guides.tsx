import { useId } from "react";

export function Guides() {
  const id = useId();
  return (
    <svg viewBox="0 0 288 288" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-foreground" fill="none">
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12V0H12" stroke="currentColor" opacity=".16" />
        </pattern>
      </defs>
      <rect width="288" height="288" fill={`url(#${id})`} />
      <path stroke="currentColor" opacity=".25" d="M0 0H288V288H0Z" />
      <path stroke="currentColor" opacity=".35" strokeDasharray="3 4" d="M144 0V288M0 144H288" />
      <path stroke="currentColor" className="text-accent" d="M0 10V0H10M278 0H288V10M288 278V288H278M10 288H0V278" />
    </svg>
  );
}
