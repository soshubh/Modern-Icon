import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, disc, tile, cut, groove, ink, dot, moving, later, symbol, platedSymbol, bloom, sweep, polygon, turnedRect } from "../icon-kit.ts";

const outlined = (shape: ReturnType<typeof rect>) => ({ ...shape, role: "stroke" as const });
const dashes = Array.from({ length: 8 }, (_, i) => {
  const at = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${+(12 + 8.5 * Math.cos(a)).toFixed(2)} ${+(12 + 8.5 * Math.sin(a)).toFixed(2)}`;
  };
  return `M${at(i * 45 + 8)}A8.5 8.5 0 0 1 ${at(i * 45 + 37)}`;
}).join("");

export const icons: IconDef[] = [
  symbol("BezierCurve", ["vector", "curve"], [
    { id: "curve", shapes: [ink("M4.5 20.5C4.5 14.5 6.5 10.75 10 9.25M19.5 20.5c0-6-2-9.75-5.5-11.25")] },
    moving("handle", [circle(5.25, 8.5, 1.75), circle(18.75, 8.5, 1.75), ink("M7 8.5h3M14 8.5h3")], "rotate(-6deg)", "tilt", "12px 8.5px"),
    moving("anchor", [rect(10, 6.5, 4, 4, "small")], "scale(1.15)", "pulse", "12px 8.5px"),
  ], { type: "bloom", cx: 12, cy: 8.5, r: 9 }),
  platedSymbol("CircleDashed", ["selection", "round"], [
    moving("arcs", [ink(dashes)], "rotate(22.5deg)", "spin"),
  ]),
  symbol("CircleHalf", ["contrast", "half"], [
    { id: "rim", shapes: [disc()] },
    moving("side", [cut("M12 5.5a6.5 6.5 0 0 1 0 13Z")], "scaleX(.9)", "flip"),
  ], bloom),
  symbol("Columns", ["layout", "vertical"], [
    moving("left", [rect(3.5, 3.5, 7.5, 17, "medium")], "translateX(-1px)", "push-left"),
    moving("right", [rect(13, 3.5, 7.5, 17, "medium")], "translateX(1px)", "push-right"),
  ], sweep),
  platedSymbol("Crop", ["trim", "resize"], [
    { id: "frame", shapes: [ink("M3.5 7H15a2 2 0 0 1 2 2v11.5")] },
    moving("edge", [ink("M7 3.5V15a2 2 0 0 0 2 2h11.5")], "translate(1px,1px)", "push-diag"),
  ]),
  symbol("Cube", ["box", "volume"], [
    moving("body", [path("M3.5 10Q3.5 8.5 4.56 7.44L7.44 4.56Q8.5 3.5 10 3.5H19Q20.5 3.5 20.5 5V14Q20.5 15.5 19.44 16.56L16.56 19.44Q15.5 20.5 14 20.5H5Q3.5 20.5 3.5 19Z"), groove("M3.77 8.5H15.5v11.74M15.5 8.5l4.62-4.62")], "translateY(-1px)", "squash", "12px 20.5px"),
  ], { type: "liquid", from: "top" }),
  symbol("Eraser", ["remove", "rubber"], [
    moving("block", [path("M13.6 4.6a2 2 0 0 1 2.8 0l3 3a2 2 0 0 1 0 2.8L11 18.8H8.2l-3.6-3.6a2 2 0 0 1 0-2.8Z"), groove("M9 9.25l5.75 5.75")], "translateX(-1px)", "push-left"),
    { id: "trace", shapes: [ink("M12.5 20h7")] },
  ], sweep),
  symbol("Exclude", ["boolean", "difference"], [
    moving("shapes", [rect(3.5, 3.5, 11, 11, "medium"), rect(9.5, 9.5, 11, 11, "medium"), { ...cut("M9.5 9.5h5v5h-5Z"), only: "filled" }], "scale(.94)", "snap"),
  ], sweep),
  symbol("Eyedropper", ["color", "sample"], [
    moving("dropper", [path(turnedRect(10, 14, 10, 3.5, -45, 1.75)), path(turnedRect(16, 8, 5.5, 5, -45, 2.5)), ink("M11.07 7.99 16.01 12.93M6.75 17.25 4 20")], "rotate(-8deg)", "tilt", "5px 19px"),
  ], sweep),
  symbol("FlipHorizontal", ["mirror", "horizontal"], [
    { id: "axis", shapes: [ink("M12 3.5v2M12 9v2M12 13v2M12 18.5v2")] },
    moving("wings", [path("M9 6.6v10.8a.6.6 0 0 1-1.05.4L3.9 12.4a.6.6 0 0 1 0-.8l4.05-5.4A.6.6 0 0 1 9 6.6Z"), path("M15 6.6v10.8a.6.6 0 0 0 1.05.4l4.05-5.4a.6.6 0 0 0 0-.8L16.05 6.2A.6.6 0 0 0 15 6.6Z")], "scaleX(.92)", "flip"),
  ], sweep),
  symbol("FlipVertical", ["mirror", "vertical"], [
    { id: "axis", shapes: [ink("M3.5 12h2M9 12h2M13 12h2M18.5 12h2")] },
    moving("wings", [path("M6.6 9h10.8a.6.6 0 0 0 .4-1.05L12.4 3.9a.6.6 0 0 0-.8 0L6.2 7.95A.6.6 0 0 0 6.6 9Z"), path("M6.6 15h10.8a.6.6 0 0 1 .4 1.05l-5.4 4.05a.6.6 0 0 1-.8 0l-5.4-4.05A.6.6 0 0 1 6.6 15Z")], "scaleY(.92)", "flip-y"),
  ], { type: "liquid", from: "top" }),
  symbol("Gradient", ["shade", "fade"], [
    { id: "frame", shapes: [tile()] },
    moving("tones", [groove("M8 7.5v9M11 7.5v9M14 9v6M17 10.5v3")], "scaleY(.8)", "level"),
  ], sweep),
  symbol("Hexagon", ["polygon", "shape"], [
    moving("hex", [path(polygon(6, 8.75, 1.75))], "rotate(30deg)", "turn"),
  ], bloom),
  symbol("Highlighter", ["marker", "annotate"], [
    moving("pen", [path("M8.5 12.5 16 5a1.5 1.5 0 0 1 2.1 0l1.4 1.4a1.5 1.5 0 0 1 0 2.1L12 16Z"), path("M8.5 12.5 12 16l-1.5 1.5H8L6.5 16v-1.5Z")], "rotate(-8deg)", "wiggle", "8px 17px"),
    { id: "mark", shapes: [ink("M3.5 20.5h7")] },
  ], sweep),
  platedSymbol("Intersect", ["overlap", "boolean"], [
    { id: "frames", shapes: [outlined(rect(3.5, 3.5, 11, 11, "medium")), outlined(rect(9.5, 9.5, 11, 11, "medium"))] },
    moving("region", [{ ...rect(9.5, 9.5, 5, 5, "small"), role: "stroke" }], "scale(1.15)", "pulse"),
  ]),
  symbol("Lasso", ["selection", "loop"], [
    moving("loop", [ink("M6.5 15.5C4.4 14.5 3.5 12.9 3.5 11c0-3.6 3.8-6.5 8.5-6.5s8.5 2.9 8.5 6.5-3.8 6.5-8.5 6.5c-1 0-2-.1-2.9-.4")], "rotate(-8deg)", "wiggle"),
    { id: "tie", shapes: [circle(8, 16.5, 1.75), ink("M8 18.25c0 1.5.75 2.25 2.25 2.25")] },
  ], bloom),
  symbol("PaintBrush", ["paint", "art"], [
    moving("brush", [path("M10.25 13.75 17.3 4.6a1.8 1.8 0 0 1 2.6 2.5l-7.5 8.6Z"), path("M10 14a3 3 0 0 0-3 3c0 1.75-1.25 2.75-3.5 3.5H9a4 4 0 0 0 4-4 2.5 2.5 0 0 0-3-2.5Z")], "rotate(-8deg)", "wiggle", "10px 14px"),
  ], sweep),
  symbol("PaintBucket", ["paint", "fill"], [
    moving("pail", [path("M11.71 6.21l5.58 5.58a1 1 0 0 1 0 1.42l-4.89 4.89a2 2 0 0 1-2.8 0l-4.2-4.2a2 2 0 0 1 0-2.8l4.89-4.89a1 1 0 0 1 1.42 0Z"), groove("M5.25 12.25h12.25"), ink("M11 5.5 9 3.5")], "rotate(-10deg)", "tilt", "11px 12px"),
    later(moving("drop", [path("M19.25 15c.9 1.3 1.25 2.2 1.25 3a1.25 1.25 0 0 1-2.5 0c0-.8.35-1.7 1.25-3Z")], "translateY(1px)", "drop", "19.25px 19px"), 120),
  ], sweep),
  symbol("PenNib", ["vector", "draw"], [
    moving("nib", [path("M4.75 19.25 6.6 10.9a1 1 0 0 1 .55-.7L14 6.75l3.25 3.25-3.45 6.85a1 1 0 0 1-.7.55Z"), groove("M5 19l4.75-4.75"), circle(10.75, 13.25, 1.5, "knockLine"), ink("M14 6.25l1.4-1.4a1 1 0 0 1 1.4 0l2.35 2.35a1 1 0 0 1 0 1.4L17.75 10")], "rotate(-8deg)", "tilt", "5px 19px"),
  ], sweep),
  symbol("Resize", ["scale", "expand"], [
    { id: "frame", shapes: [rect(3.5, 3.5, 17, 17, "medium")] },
    moving("arrow", [groove("M8.5 15.5l7-7M11 8.5h4.5V13")], "translate(1px,-1px)", "push-diag"),
  ], sweep),
  symbol("Rows", ["layout", "horizontal"], [
    moving("upper", [rect(3.5, 3.5, 17, 7.5, "medium")], "translateY(-1px)", "push-up"),
    moving("lower", [rect(3.5, 13, 17, 7.5, "medium")], "translateY(1px)", "push-down"),
  ], sweep),
  symbol("Ruler", ["measure", "length"], [
    moving("rule", [path(turnedRect(12, 12, 19, 7, -45, 1.75)), groove("M7.5 12l1.75 1.75M10 9.5l1.25 1.25M12.5 7l1.75 1.75M15 4.5l1.25 1.25")], "rotate(-8deg)", "tilt"),
  ], sweep),
  symbol("Scissors", ["cut", "trim"], [
    moving("upper", [circle(6.5, 7, 2.75), ink("M8.75 8.75 20 18")], "rotate(-8deg)", "open-up", "12px 12px"),
    moving("lower", [circle(6.5, 17, 2.75), ink("M8.75 15.25 20 6")], "rotate(8deg)", "open-down", "12px 12px"),
  ], bloom),
  platedSymbol("Scribble", ["draw", "sketch"], [
    moving("stroke", [ink("M4 13.5c2-3.5 5-6.5 6.5-5.5 1.75 1.2-4 6.75-2 8 1.6 1 5.5-5.75 7.5-4.75 1.6.8-1.5 5-.25 5.75 1 .6 2.75-1 3.75-2")], "rotate(-6deg)", "wiggle"),
  ]),
  platedSymbol("Selection", ["select", "marquee"], [
    moving("marquee", [ink("M3.5 7V6a2.5 2.5 0 0 1 2.5-2.5h1M17 3.5h1A2.5 2.5 0 0 1 20.5 6v1M20.5 17v1a2.5 2.5 0 0 1-2.5 2.5h-1M7 20.5H6A2.5 2.5 0 0 1 3.5 18v-1M10.5 3.5h3M10.5 20.5h3M3.5 10.5v3M20.5 10.5v3")], "scale(1.06)", "pulse"),
  ]),
  symbol("Shapes", ["geometry", "objects"], [
    moving("triangle", [path("M7.35 4.1a1 1 0 0 1 1.7 0l3.2 5.4a1 1 0 0 1-.85 1.5H5a1 1 0 0 1-.85-1.5Z")], "translateY(-1px)", "snap", "8px 7.5px"),
    later(moving("circle", [circle(16.5, 7.5, 3.5)], "scale(1.1)", "snap", "16.5px 7.5px"), 80),
    later(moving("square", [rect(8.25, 13, 7.5, 7.5, "small")], "rotate(8deg)", "snap", "12px 16.75px"), 160),
  ], sweep),
  platedSymbol("SplitHorizontal", ["divide", "horizontal"], [
    { id: "axis", shapes: [ink("M12 3.5v17")] },
    moving("left", [ink("M9 12H3.5M6 9.5 3.5 12 6 14.5")], "translateX(-1px)", "push-left"),
    moving("right", [ink("M15 12h5.5M18 9.5l2.5 2.5-2.5 2.5")], "translateX(1px)", "push-right"),
  ]),
  platedSymbol("SplitVertical", ["divide", "vertical"], [
    { id: "axis", shapes: [ink("M3.5 12h17")] },
    moving("up", [ink("M12 9V3.5M9.5 6 12 3.5 14.5 6")], "translateY(-1px)", "push-up"),
    moving("down", [ink("M12 15v5.5M9.5 18l2.5 2.5 2.5-2.5")], "translateY(1px)", "push-down"),
  ]),
  symbol("Stamp", ["seal", "print"], [
    moving("handle", [path("M9.5 11.5V9.3a3.5 3.5 0 1 1 5 0v2.2h3.5a2 2 0 0 1 2 2V15a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1v-1.5a2 2 0 0 1 2-2Z")], "translateY(1px)", "push-down"),
    { id: "print", shapes: [ink("M6 19.5h12")] },
  ], sweep),
  symbol("Subtract", ["boolean", "minus"], [
    { id: "back", shapes: [outlined(rect(9.5, 9.5, 11, 11, "medium"))] },
    moving("front", [rect(3.5, 3.5, 11, 11, "medium")], "translate(-1px,-1px)", "push-diag"),
  ], sweep),
  symbol("Swatches", ["color", "samples"], [
    { id: "front", shapes: [rect(3.5, 3.5, 7, 17, "medium"), dot(7, 16.5)] },
    moving("fan", [ink("M10.5 8.5l3.35-3.35a1.5 1.5 0 0 1 2.1 0l2.9 2.9a1.5 1.5 0 0 1 0 2.1L10.5 18.5M10.5 20.5H19a1.5 1.5 0 0 0 1.5-1.5v-4a1.5 1.5 0 0 0-1.5-1.5h-2.5")], "rotate(6deg)", "tilt", "7px 17px"),
  ], sweep),
  symbol("Triangle", ["shape", "polygon"], [
    moving("shape", [path(polygon(3, 9.5, 2, 12, 13.25))], "scale(.94)", "squash", "12px 18px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("Unite", ["boolean", "union"], [
    moving("combined", [path("M6.5 3.5h5a3 3 0 0 1 3 3v3h3a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-3h-3a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3Z")], "scale(.94)", "snap"),
  ], sweep),
  symbol("Bandaids", ["health", "bandage"], [
    moving("strip", [path(turnedRect(12, 12, 21, 8, -45, 4)), groove(turnedRect(12, 12, 6, 6, -45, 1)), dot(8.5, 15.5), dot(15.5, 8.5)], "rotate(-8deg)", "wiggle"),
  ], sweep),
  symbol("Barbell", ["gym", "weight"], [
    moving("bar", [rect(5, 6, 3.5, 12, "small"), rect(15.5, 6, 3.5, 12, "small"), ink("M3.5 12H5M8.5 12h7M19 12h1.5")], "translateY(-1px)", "push-up"),
  ], sweep),
  symbol("Bed", ["sleep", "room"], [
    { id: "frame", shapes: [ink("M3.5 5.5v14M20.5 19.5V16M3.5 16h17"), rect(5.5, 10.5, 4.5, 3.5, "small")] },
    moving("blanket", [path("M13 9.5h4a3.5 3.5 0 0 1 3.5 3.5v3H12v-5.5a1 1 0 0 1 1-1Z")], "scaleY(.9)", "squash", "16px 16px"),
  ], sweep),
];
