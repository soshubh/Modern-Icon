"use client";

import { ICONS } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";
import { useIconState } from "./useIconState";

type Action = "copy" | "check" | "download" | "info" | "menu" | "close" | "search";

// Optical sizes on the 24-unit grid. Small controls need a heavier stroke.
export const buttonIcon = {
  inline: { size: 16, strokeWidth: 1.75 },
  standalone: { size: 20, strokeWidth: 1.5 },
  navigation: { size: 24, strokeWidth: 1.5 },
} as const;

// Attach handlers to the whole control so its label and padding respond too.
export function useActionIcon(name: Action, context: keyof typeof buttonIcon = "inline", className?: string) {
  const icon = ICONS.find(item => item.slug === name)!;
  const { state, handlers } = useIconState(icon.clickMs);
  return {
    handlers,
    glyph: (
      <AnimatedIcon
        key={name}
        icon={icon}
        {...buttonIcon[context]}
        state={state}
        active={false}
        className={className}
      />
    ),
  };
}
