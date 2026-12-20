import React, { useEffect, useId, useRef, useState } from "react";
import { AccessibilityInfo, Pressable } from "react-native";
import Svg, { Defs, G, Mask, Path, Rect } from "react-native-svg";
import catalog from "./icons.json";

export function createIcon(name) {
  const icon = catalog[name];
  return function ModernIcon({
    size = 24, color = "#000", strokeWidth = 1.25, variant = "outline",
    active, reducedMotion, onPress, accessibilityLabel, disabled, hitSlop,
  }) {
    const maskId = "cut" + useId().replace(/[^a-zA-Z0-9]/g, "");
    const [reduce, setReduce] = useState(true);
    const [frame, setFrame] = useState(0);
    const request = useRef(null);
    const motion = !(reducedMotion ?? reduce);
    useEffect(() => {
      let mounted = true;
      const sync = value => { if (mounted) setReduce(value); };
      AccessibilityInfo.isReduceMotionEnabled().then(sync);
      const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", sync);
      return () => {
        mounted = false;
        sub.remove();
        if (request.current != null) cancelAnimationFrame(request.current);
      };
    }, []);

    function tap(event) {
      if (request.current != null) cancelAnimationFrame(request.current);
      if (motion) {
        const start = performance.now();
        function tick() {
          const progress = (performance.now() - start) / icon.ms;
          setFrame(progress >= 1 ? 0 : 1 + Math.floor(progress * 30));
          if (progress < 1) request.current = requestAnimationFrame(tick);
        }
        tick();
      }
      onPress(event);
    }

    const layers = active || variant === "filled" ? icon.filled : icon.outline;
    function paint(cut) {
      const ink = cut ? "black" : color;
      return layers.map(({ frames, shapes, cut: isCut }, i) => {
        if (cut !== isCut) return null;
        const [a,b,c,d,x,y,opacity] = frames[motion ? frame : 0] ?? frames[0];
        return (
          <G key={i} transform={[a,b,c,d,x,y]} opacity={opacity}>
            {shapes.map((shape, j) => (
              <Path key={j} d={shape.d} fill={shape.fill ? ink : "none"}
                stroke={shape.stroke ? ink : "none"} strokeWidth={shape.stroke * strokeWidth}
                strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </G>
        );
      });
    }
    const masked = layers.some(l => l.cut);
    const drawing = (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        {masked && <Defs><Mask id={maskId} x={0} y={0} width={24} height={24} maskUnits="userSpaceOnUse">
          <Rect width={24} height={24} fill="white" />
          {paint(true)}
        </Mask></Defs>}
        <G mask={masked ? `url(#${maskId})` : undefined}>{paint(false)}</G>
      </Svg>
    );
    if (!onPress) return drawing;
    return (
      <Pressable onPress={tap} disabled={disabled} hitSlop={hitSlop} accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? name} accessibilityState={{ selected: active, disabled }}
        style={({ pressed }) => ({ alignSelf: "center", opacity: pressed ? 0.7 : 1 })}>
        {drawing}
      </Pressable>
    );
  };
}
