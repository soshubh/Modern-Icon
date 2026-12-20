"use client";

import { createElement, useId, type ComponentPropsWithoutRef, type CSSProperties, type Ref } from "react";
import { DEFAULT_STROKE, bareStyle, fillShapes, hasKnock, isKnock, liquidShape, motionStyle, shapeAttributes } from "../lib/icon-model.ts";
import type { IconDef, IconState, IconStatus, Shape, Variant } from "../lib/icon-model.js";

export type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "children" | "strokeWidth" | "color"> & {
  variant?: Variant;
  state?: IconState;
  /** Fills the outline with an animated liquid, like a selected tab. */
  active?: boolean;
  /** Dims the icon and ignores hover, press and click. */
  disabled?: boolean;
  /** Loading shows a spinner; success and error recolour the icon. */
  status?: IconStatus;
  size?: number;
  strokeWidth?: number;
  color?: string;
  /** Stagger for click animations, e.g. "120ms". */
  delay?: string;
  title?: string;
};

function renderShape(s: Shape, mode: Variant | "mask", sw: number, key: number) {
  const props = shapeAttributes(s, mode, sw);
  if (!props) return null;
  const detail = mode === "outline" && isKnock(s);
  return createElement(s.tag, {
    key,
    ...props,
    className: detail ? (s.bare ? "mi-detail mi-bare" : "mi-detail") : undefined,
    style: detail ? (bareStyle(s) as CSSProperties) : undefined,
  });
}

export function AnimatedIcon({
  icon,
  variant = "outline",
  state: requestedState = "idle",
  active,
  disabled,
  status,
  size = 24,
  strokeWidth = DEFAULT_STROKE,
  color,
  delay,
  className,
  style,
  title,
  svgRef,
  ...svgProps
}: IconProps & { icon: IconDef; svgRef?: Ref<SVGSVGElement> }) {
  const uid = `mi-${icon.slug}-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const state = disabled || status === "loading" ? "idle" : requestedState;
  // The liquid layer only exists when a consumer opts into the active state.
  const isActive = active ?? state === "click";
  const liquid = variant === "outline" && (active !== undefined || state === "click");
  const knocks = hasKnock(icon) && (variant === "filled" || liquid);
  const fill = liquidShape(icon.fill);
  const parts = icon.parts.filter((p) => fillShapes(p).length > 0);

  return (
    <svg
      ref={svgRef}
      className={`mi ${className ?? ""}`}
      data-s={state}
      data-active={liquid ? String(isActive) : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-status={status}
      aria-busy={status === "loading" ? true : undefined}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      style={{ color, "--d": delay, ...style } as CSSProperties}
      aria-hidden={title || svgProps["aria-label"] || svgProps["aria-labelledby"] ? undefined : true}
      role={title || svgProps["aria-label"] || svgProps["aria-labelledby"] ? "img" : undefined}
      {...svgProps}
    >
      {title && <title>{title}</title>}
      {knocks && (
        <defs>
          <mask id={uid} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
            <rect x="-4" y="-4" width="32" height="32" fill="white" stroke="none" />
            {icon.parts.map((part) =>
              part.shapes.some(isKnock) ? (
                <g key={part.id} className="mi-part" style={motionStyle(part) as CSSProperties}>
                  {part.shapes.map((s, i) => renderShape(s, "mask", strokeWidth, i))}
                </g>
              ) : null,
            )}
          </mask>
        </defs>
      )}
      <g className="mi-part" style={motionStyle(icon.root) as CSSProperties}>
        <g mask={knocks && variant === "filled" ? `url(#${uid})` : undefined}>
          {icon.parts.map((part) => (
            <g
              key={part.id}
              opacity={part.fx ? 0 : undefined}
              className={part.fx ? "mi-part mi-fx" : "mi-part"}
              style={motionStyle(part) as CSSProperties}
            >
              {part.shapes.map((s, i) => renderShape(s, variant, strokeWidth, i))}
            </g>
          ))}
        </g>
        {liquid && (
          <g mask={knocks ? `url(#${uid})` : undefined} stroke="none">
            {parts.map((part) => (
              <g key={part.id} className="mi-part" style={motionStyle(part) as CSSProperties}>
                <clipPath id={`${uid}-${part.id}`}>
                  {fillShapes(part).map((s, i) => createElement(s.tag, { key: i, ...s.attrs }))}
                </clipPath>
                <g clipPath={`url(#${uid}-${part.id})`}>
                  <g transform={fill.skew ? "skewX(-12)" : undefined}>
                    {createElement(fill.tag, {
                      ...fill.attrs,
                      className: "mi-liquid",
                      fill: "currentColor",
                      style: fill.style as CSSProperties,
                    })}
                  </g>
                </g>
              </g>
            ))}
          </g>
        )}
      </g>
      <g className="mi-spinner">
        <circle cx="12" cy="12" r="8" opacity="0.2" />
        <circle cx="12" cy="12" r="8" strokeDasharray="14 37" />
      </g>
    </svg>
  );
}
