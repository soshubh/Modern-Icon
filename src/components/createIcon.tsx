"use client";

import { forwardRef } from "react";
import type { IconDef } from "../lib/icon-model.js";
import { AnimatedIcon, type IconProps } from "./AnimatedIcon.js";
import { useIconState } from "./useIconState.js";

export function createIcon(icon: IconDef) {
  const Component = forwardRef<SVGSVGElement, IconProps>(function Icon(props, ref) {
    const { state, handlers } = useIconState(icon.clickMs);
    if (props.state !== undefined || props.disabled) {
      return <AnimatedIcon {...props} icon={icon} svgRef={ref} />;
    }

    return (
      <AnimatedIcon
        {...props}
        icon={icon}
        svgRef={ref}
        state={state}
        onPointerEnter={(event) => { handlers.onPointerEnter(event); props.onPointerEnter?.(event); }}
        onPointerLeave={(event) => { handlers.onPointerLeave(); props.onPointerLeave?.(event); }}
        onPointerDown={(event) => { handlers.onPointerDown(event); props.onPointerDown?.(event); }}
        onPointerUp={(event) => { handlers.onPointerUp(); props.onPointerUp?.(event); }}
        onPointerCancel={(event) => { handlers.onPointerCancel(); props.onPointerCancel?.(event); }}
        onBlur={(event) => { handlers.onBlur(); props.onBlur?.(event); }}
        onKeyDown={(event) => { handlers.onKeyDown(event); props.onKeyDown?.(event); }}
        onKeyUp={(event) => { handlers.onKeyUp(event); props.onKeyUp?.(event); }}
      />
    );
  });
  Component.displayName = icon.name;
  return Component;
}
