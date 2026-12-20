import type { IconDef } from "../icon-model.ts";
import { path, circle, tile, groove, ink, dot, moving, symbol, platedSymbol, polar, bloom, sweep } from "../icon-kit.ts";

// Ring segment whose ends are parallel to the radius, so neighbouring segments keep an even gap.
function segment(from: number, to: number, inner: number, outer: number, gap: number) {
  const edge = (deg: number, r: number, side: 1 | -1) => polar(deg + side * (Math.asin(gap / r) * 180) / Math.PI, r);
  const large = to - from > 180 ? 1 : 0;
  return `M${edge(from, outer, 1)}A${outer} ${outer} 0 ${large} 1 ${edge(to, outer, -1)}`
    + `L${edge(to, inner, -1)}A${inner} ${inner} 0 ${large} 0 ${edge(from, inner, 1)}Z`;
}

const axis = () => ink("M4 4v14.5A1.5 1.5 0 0 0 5.5 20H20");

export const icons: IconDef[] = [
  symbol("LineChart", ["line graph", "statistics", "growth", "analytics"], [
    { id: "frame", shapes: [tile()] },
    moving("line", [groove("M7 15.5l3.25-3.75 3 2.25L17 8.5")], "scaleY(1.12)", "linechart-line", "7px 16px"),
  ], sweep),
  symbol("PieChart", ["pie graph", "share", "proportion", "analytics"], [
    { id: "pie", shapes: [path("M11 13V5.5A7.5 7.5 0 1 0 18.5 13Z"), { ...groove("M12 3.5V12h8.5"), only: "filled" }] },
    moving("slice", [path("M13 11V3.5A7.5 7.5 0 0 1 20.5 11Z")], "translate(.6px,-.6px)", "piechart-slice", "13px 11px"),
  ], bloom),
  symbol("DonutChart", ["ring chart", "breakdown", "proportion", "analytics"], [
    moving("ring", [path(segment(90, 360, 4.75, 8.5, 1.1))], "rotate(-4deg)", "donutchart-ring"),
    moving("segment", [path(segment(0, 90, 4.75, 8.5, 1.1))], "rotate(-12deg)", "donutchart-segment"),
  ], bloom),
  symbol("AreaChart", ["area graph", "volume", "statistics", "analytics"], [
    { id: "axis", shapes: [axis()] },
    moving("area", [path("M7.5 17v-4.5L11 9l3 2.5 5-5V17Z")], "scaleY(1.1)", "areachart-area", "13px 17px"),
  ]),
  symbol("ScatterChart", ["scatter plot", "correlation", "data points", "analytics"], [
    { id: "axis", shapes: [axis()] },
    moving("low", [circle(9, 15.5, 1.5)], "translate(0px,-.5px)", "scatterchart-low", "9px 15.5px"),
    moving("middle", [circle(12.5, 11, 1.5)], "translate(0px,.5px)", "scatterchart-middle", "12.5px 11px"),
    moving("right", [circle(17, 13.5, 1.5)], "translate(0px,-.5px)", "scatterchart-right", "17px 13.5px"),
    moving("high", [circle(17.5, 6.5, 1.5)], "translate(0px,.5px)", "scatterchart-high", "17.5px 6.5px"),
  ], sweep),
  platedSymbol("TrendUp", ["increase", "growth", "rising", "profit"], [
    moving("arrow", [ink("M4 17l5.5-5.5 3.5 3.5L20 8M15 8h5v5")], "translate(.75px,-.75px)", "trendup-arrow", "4px 17px"),
  ]),
  platedSymbol("TrendDown", ["decrease", "decline", "falling", "loss"], [
    moving("arrow", [ink("M4 7l5.5 5.5 3.5-3.5L20 16M15 16h5v-5")], "translate(.75px,.75px)", "trenddown-arrow", "4px 7px"),
  ]),
  symbol("Gauge", ["speedometer", "meter", "performance", "dashboard"], [
    { id: "dial", shapes: [path("M5.99 19.01A8.5 8.5 0 1 1 18.01 19.01Z")] },
    moving("needle", [groove("M12 13l3.5-4"), dot(12, 13)], "rotate(-15deg)", "gauge-needle", "12px 13px"),
  ], bloom),
  platedSymbol("Activity", ["pulse", "heartbeat", "health", "monitor"], [
    moving("pulse", [ink("M3.5 12h3.5l2.5-6 5 12 2.5-6h3.5")], "scaleY(1.15)", "activity-pulse"),
  ]),
  symbol("Target", ["goal", "bullseye", "aim", "objective"], [
    moving("rings", [circle(11, 13, 7.5), circle(11, 13, 4.25, "knockLine"), dot(11, 13)], "scale(.97)", "target-rings", "11px 13px"),
    moving("arrow", [ink("M11 13l7.5-7.5M16.5 3.75V7.5h3.75"), groove("M11 13l5.25-5.25")], "translate(.6px,-.6px)", "target-arrow", "11px 13px"),
  ], bloom),
];
