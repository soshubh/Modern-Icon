import type { IconDef, Shape } from "../icon-model.ts";
import { path, circle, rect, line, disc, cut, groove, ink, dot, moving, later, symbol, platedSymbol, bloom, sweep, turnedRect, plate, grow } from "../icon-kit.ts";

const divideMark = (shape: Shape): Shape => ({
  ...shape, attrs: { ...shape.attrs, transform: grow(.7) }, bare: "scale(1)",
});

const battery = [rect(3.5, 7, 15, 10, "medium"), line(20.75, 10.5, 20.75, 13.5)];
const cloud = "M7.5 18.5a3.5 3.5 0 0 1-.5-6.97 5 5 0 0 1 9.6-1.4A4.25 4.25 0 0 1 16.25 18.5Z";
const lens = [circle(11, 11, 6.5), line(15.6, 15.6, 19.5, 19.5)];
const slash = [line(4.5, 4.5, 19.5, 19.5), { ...groove("M6.75 4.25 19.75 17.25"), swMul: 0.9, only: "filled" as const }];
const knockRing = (cx: number, cy: number, r: number) => [
  { ...circle(cx, cy, r, "knockLine"), only: "outline" as const },
  { ...cut(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`), only: "filled" as const },
];
const outlined = (shape: ReturnType<typeof rect>, role: "stroke" | "knockLine" = "stroke") => ({ ...shape, role });

export const icons: IconDef[] = [
  symbol("FirstAid", ["medical", "help"], [
    moving("cross", [path("M10 4h4a1 1 0 0 1 1 1v4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h4V5a1 1 0 0 1 1-1Z")], "scale(1.06)", "beat"),
  ], bloom),
  symbol("Buoy", ["rescue", "safety", "float ring"], [
    moving("ring", [disc(), ...knockRing(12, 12, 3.5), groove("M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5")], "rotate(15deg)", "turn"),
  ], bloom),
  symbol("Pill", ["medicine", "capsule"], [
    moving("capsule", [path(turnedRect(12, 12, 17, 7.5, -45, 3.75)), groove("M9.35 9.35 14.65 14.65")], "rotate(-8deg)", "tilt"),
  ], sweep),
  symbol("Stethoscope", ["doctor", "health"], [
    { id: "tube", shapes: [ink("M6 3.5v5a4 4 0 0 0 8 0v-5M10 12.5v2a4.25 4.25 0 0 0 8.5 0v-1.75")] },
    moving("sensor", [circle(18.5, 11, 1.75)], "scale(1.15)", "pulse", "18.5px 11px"),
  ], bloom),
  symbol("Syringe", ["injection", "vaccine"], [
    { id: "barrel", shapes: [path(turnedRect(12.5, 11.5, 10, 5, -45, 1.5)), groove("M10.25 11.75l1.5 1.5M12.25 9.75l1.5 1.5"), ink("M8.5 15.5 4 20")] },
    moving("plunger", [ink("M16 8l2.5-2.5M16.5 3.5l4 4")], "translate(-1px,1px)", "push-down-left"),
  ], sweep),
  symbol("AppWindow", ["desktop", "panel"], [
    { id: "window", shapes: [rect(3.5, 3.5, 17, 17, "medium"), groove("M3.5 8.5h17M9 8.5v12")] },
    moving("lights", [dot(6.5, 6), dot(9.5, 6)], "scale(1.15)", "pulse", "8px 6px"),
  ], sweep),
  symbol("BatteryCharging", ["power", "charge"], [
    { id: "case", shapes: battery },
    moving("bolt", [groove("M12 9.5 9.75 12h3L10.5 14.5")], "scale(1.12)", "pulse", "11px 12px"),
  ], sweep),
  symbol("BatteryEmpty", ["power", "empty"], [
    moving("case", battery, "rotate(-4deg)", "wiggle"),
  ], sweep),
  symbol("BatteryLow", ["power", "low"], [
    { id: "case", shapes: battery },
    moving("level", [groove("M7.5 10.5v3")], "scaleY(.6)", "level", "7.5px 13.5px"),
  ], sweep),
  symbol("BatteryWarning", ["power", "alert"], [
    { id: "case", shapes: battery },
    moving("alert", [groove("M11 10v1.75"), dot(11, 14.25)], "translateY(-1px)", "nod", "11px 14px"),
  ], sweep),
  symbol("BellZ", ["sleep", "silent"], [
    moving("bell", [path("M10.5 4.5a5 5 0 0 0-5 5v2.7L4.2 14.5a1 1 0 0 0 .87 1.5h10.86A1 1 0 0 0 16.8 14.5l-1.3-2.3V9.5a5 5 0 0 0-5-5Z"), ink("M8.5 19.25a2 1.5 0 0 0 4 0")], "rotate(6deg)", "ring", "10.5px 4.5px"),
    later(moving("sleep", [ink("M16.5 3.5h3l-3 3.5h3")], "translate(1px,-1px)", "float", "18px 5.25px"), 120),
  ], { type: "liquid", from: "top" }),
  platedSymbol("Bluetooth", ["wireless", "connection"], [
    moving("rune", [ink("M7 8l10 8-5 4.5V3.5l5 4.5L7 16")], "scale(1.06)", "pulse"),
  ]),
  platedSymbol("BluetoothOn", ["bluetooth connected", "wireless", "paired"], [
    { id: "rune", shapes: [ink("M8 8.5l8 7-4 3.5V5l4 3.5-8 7")] },
    moving("signal", [dot(5, 12), dot(19, 12)], "scale(1.15)", "pulse"),
  ]),
  platedSymbol("BluetoothOff", ["bluetooth slash", "wireless", "disabled"], [
    { id: "rune", shapes: [ink("M12 12V3.5l5 4.5-5 4M7 16l5-4M12 12v8.5l4.5-4")] },
    moving("slash", [ink("M4.5 4.5l15 15")], "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ]),
  symbol("Browser", ["web", "internet"], [
    { id: "window", shapes: [rect(3.5, 4.5, 17, 15, "medium"), groove("M3.5 9h17"), dot(6.5, 6.75)] },
    moving("address", [groove("M10 6.75h7.5")], "scaleX(.9)", "type", "10px 6.75px"),
  ], sweep),
  platedSymbol("SignalOff", ["cell signal slash", "offline", "network"], [
    moving("bars", [ink("M6.5 17.5v2M10.5 14v5.5M14.5 10.5v2.85M14.5 17.65v1.85M18.5 7v10.35")], "scaleY(.9)", "level", "12.5px 19.5px"),
    moving("slash", [ink("M4.5 5.5l14 14")], "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ]),
  symbol("CloudArrowDown", ["download", "cloud"], [
    { id: "cloud", shapes: [path(cloud)] },
    moving("arrow", [groove("M12 10.5v5M9.75 13.25 12 15.5l2.25-2.25")], "translateY(1px)", "push-down"),
  ], sweep),
  symbol("CloudCheck", ["sync", "saved"], [
    { id: "cloud", shapes: [path(cloud)] },
    moving("tick", [groove("M9.5 13.5l1.75 1.75 3.5-3.5")], "scale(1.12)", "tick", "12px 13.5px"),
  ], sweep),
  symbol("CloudOff", ["cloud slash", "offline", "cloud"], [
    { id: "cloud", shapes: [path(cloud)] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ], sweep),
  platedSymbol("Command", ["keyboard", "shortcut"], [
    moving("loops", [ink("M9 9H6.75A2.25 2.25 0 1 1 9 6.75v10.5A2.25 2.25 0 1 1 6.75 15h10.5A2.25 2.25 0 1 1 15 17.25V6.75A2.25 2.25 0 1 1 17.25 9Z")], "rotate(15deg)", "turn"),
  ]),
  symbol("Cursor", ["pointer", "select"], [
    moving("pointer", [path("M5.6 4.3l13 5.2a.8.8 0 0 1-.05 1.5l-5.3 1.85a1 1 0 0 0-.6.6l-1.85 5.3a.8.8 0 0 1-1.5.05L4.3 5.6a1 1 0 0 1 1.3-1.3Z")], "translate(-1px,-1px)", "push-up-left"),
  ], sweep),
  symbol("CursorClick", ["pointer", "click"], [
    moving("pointer", [path("M9.6 8.3l10 4a.8.8 0 0 1-.05 1.5l-3.8 1.35a1 1 0 0 0-.6.6l-1.35 3.8a.8.8 0 0 1-1.5.05l-4-10a1 1 0 0 1 1.3-1.3Z")], "translate(-1px,-1px)", "push-up-left"),
    later(moving("burst", [ink("M6.5 3.5v2M3.5 6.5h2M4.5 4.5l1 1M9.5 4.5l-1 1M4.5 9.5l1-1")], "scale(1.1)", "burst", "6.5px 6.5px"), 120),
  ], sweep),
  symbol("DeviceRotate", ["orientation", "screen"], [
    moving("phone", [rect(8, 6, 8, 12, "small"), groove("M10.75 15.5h2.5")], "rotate(-8deg)", "tilt"),
    moving("arcs", [ink("M3.5 10.5A8.5 8.5 0 0 1 9 3.9M7 3.5l2 .4-.4 2M20.5 13.5A8.5 8.5 0 0 1 15 20.1M17 20.5l-2-.4.4-2")], "rotate(15deg)", "turn"),
  ], sweep),
  symbol("DeviceTablet", ["tablet", "screen"], [
    moving("case", [rect(4.5, 3.5, 15, 17, "medium"), groove("M10.5 17h3")], "rotate(-6deg)", "tilt"),
  ], sweep),
  symbol("Devices", ["screens", "responsive"], [
    moving("monitor", [rect(3.5, 4.5, 11, 9, "medium"), ink("M9 13.5V17M6.5 17h5")], "translateY(-1px)", "snap"),
    later(moving("phone", [rect(16, 9.5, 4.5, 11, "small")], "translateY(-1px)", "snap", "18.25px 15px"), 100),
  ], sweep),
  symbol("Flashlight", ["torch", "light"], [
    moving("torch", [path("M8 3.5h8a1 1 0 0 1 1 1v1.2a2 2 0 0 1-.4 1.2L14.5 9.8v9.2a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 9.5 19V9.8L7.4 6.9A2 2 0 0 1 7 5.7V4.5a1 1 0 0 1 1-1Z"), groove("M7.25 6.5h9.5"), dot(12, 13)], "rotate(-6deg)", "tilt", "12px 20px"),
  ], sweep),
  symbol("Keyboard", ["typing", "keys"], [
    { id: "case", shapes: [rect(3.5, 6, 17, 12, "medium"), dot(7, 10), dot(10.33, 10), dot(13.67, 10), dot(17, 10)] },
    moving("space", [groove("M8.5 14h7")], "scaleX(.9)", "type", "12px 14px"),
  ], sweep),
  platedSymbol("LinkBreak", ["unlink", "disconnect"], [
    moving("left", [ink("M10 8H8a4 4 0 0 0 0 8h2")], "translateX(-1px)", "push-left"),
    moving("right", [ink("M14 8h2a4 4 0 0 1 0 8h-2")], "translateX(1px)", "push-right"),
    { id: "spark", shapes: [ink("M12 3.5V5.5M12 18.5v2")] },
  ]),
  symbol("ZoomOut", ["magnifying glass minus", "zoom", "out"], [
    moving("lens", [...lens, groove("M8.25 11h5.5")], "scale(.94)", "search-zoom", "11px 11px"),
  ], { type: "bloom", cx: 11, cy: 11, r: 7.5 }),
  symbol("ZoomIn", ["magnifying glass plus", "zoom", "in"], [
    moving("lens", [...lens, groove("M8.25 11h5.5M11 8.25v5.5")], "scale(1.06)", "search-zoom", "11px 11px"),
  ], { type: "bloom", cx: 11, cy: 11, r: 7.5 }),
  symbol("Mouse", ["pointer", "scroll"], [
    { id: "case", shapes: [rect(6.5, 3.5, 11, 17, "large")] },
    moving("wheel", [groove("M12 7.5V10")], "translateY(1px)", "push-down"),
  ], sweep),
  symbol("Plug", ["electric", "connect"], [
    moving("plug", [path("M7.5 8.5h9a1 1 0 0 1 1 1V11a5.5 5.5 0 0 1-11 0V9.5a1 1 0 0 1 1-1Z"), ink("M9.5 3.5v5M14.5 3.5v5")], "translateY(-1px)", "push-up"),
    { id: "cord", shapes: [ink("M12 16.5v4")] },
  ], sweep),
  symbol("PlugsConnected", ["connection", "power"], [
    moving("left", [path("M10.5 8v8H9a4 4 0 0 1 0-8Z"), ink("M3.5 12H5M10.5 10h2.5M10.5 14h2.5")], "translateX(1px)", "push-right"),
    moving("right", [path("M13.5 8H15a4 4 0 0 1 0 8h-1.5Z"), ink("M19 12h1.5")], "translateX(-1px)", "push-left"),
  ], sweep),
  platedSymbol("Power", ["shutdown", "on"], [
    moving("ring", [ink("M7.5 7a7 7 0 1 0 9 0")], "scale(1.05)", "pulse"),
    moving("switch", [ink("M12 3.5V11")], "translateY(1px)", "push-down"),
  ]),
  platedSymbol("ScanSmiley", ["face", "recognition"], [
    moving("frame", [ink("M3.5 8V6a2.5 2.5 0 0 1 2.5-2.5h2M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2")], "scale(1.06)", "pulse"),
    moving("eyes", [ink("M9.5 9.5v1M14.5 9.5v1")], "scaleY(.5)", "blink", "12px 10px"),
    { id: "smile", shapes: [ink("M9 14a3.5 3.5 0 0 0 6 0")] },
  ]),
  symbol("SimCard", ["mobile", "network"], [
    moving("card", [path("M6 5.5a2 2 0 0 1 2-2h6.2a2 2 0 0 1 1.4.6l2.8 2.8a2 2 0 0 1 .6 1.4V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"), outlined(rect(9, 11, 6, 6.5, "small"), "knockLine"), groove("M9 14.25h6")], "rotate(-6deg)", "tilt"),
  ], sweep),
  symbol("Tabs", ["browser", "windows"], [
    { id: "window", shapes: [rect(3.5, 4.5, 17, 15, "medium"), groove("M3.5 9h17")] },
    moving("dividers", [groove("M9.5 4.5V9M15 4.5V9")], "translateX(1px)", "push-right"),
  ], sweep),
  symbol("TreeView", ["hierarchy", "nodes"], [
    { id: "root", shapes: [rect(3.5, 3.5, 6, 4.5, "small"), ink("M6.5 8v8.5a2 2 0 0 0 2 2H13M6.5 11.75H13")] },
    moving("first", [rect(13, 9.75, 7.5, 4, "small")], "translateX(1px)", "snap", "16.75px 11.75px"),
    later(moving("second", [rect(13, 16.5, 7.5, 4, "small")], "translateX(1px)", "snap", "16.75px 18.5px"), 100),
  ], sweep),
  symbol("Vibrate", ["phone", "buzz"], [
    moving("phone", [rect(7.5, 4, 9, 16, "medium"), groove("M10.75 16.5h2.5")], "rotate(-6deg)", "wiggle"),
    later(moving("waves", [ink("M4.75 8q-3 4 0 8M19.25 8q3 4 0 8")], "scale(1.1)", "pulse"), 80),
  ], sweep),
  symbol("Divide", ["math", "division"], [
    { id: "plate", shapes: [plate()] },
    { id: "bar", shapes: [divideMark(groove("M5 12h14"))] },
    moving("dots", [7, 17].map(y => divideMark(circle(12, y, 1.5, "knock"))), "scaleY(1.15)", "squash"),
  ], bloom),
  platedSymbol("Equals", ["math", "equal"], [
    moving("top", [ink("M5.5 9h13")], "translateX(-1px)", "push-left"),
    moving("bottom", [ink("M5.5 15h13")], "translateX(1px)", "push-right"),
  ]),
  platedSymbol("Function", ["math", "formula"], [
    moving("curve", [ink("M6.5 19.5c1.75 0 2.6-.9 3.1-2.75l2.3-8.5c.5-1.85 1.35-2.75 3.1-2.75H17")], "rotate(-6deg)", "wiggle"),
    later(moving("bar", [ink("M8.5 10.5h7")], "scaleX(.9)", "type"), 100),
  ]),
  platedSymbol("Infinity", ["loop", "forever"], [
    moving("loop", [ink("M12 12c-1.5-2-3-3.5-5-3.5a3.5 3.5 0 0 0 0 7c2 0 3.5-1.5 5-3.5s3-3.5 5-3.5a3.5 3.5 0 0 1 0 7c-2 0-3.5-1.5-5-3.5Z")], "scaleX(.94)", "flip"),
  ]),
  platedSymbol("NotEquals", ["math", "unequal"], [
    { id: "bars", shapes: [ink("M5.5 9h13M5.5 15h13")] },
    moving("slash", [ink("M15.5 4.5l-7 15")], "rotate(8deg)", "snap"),
  ]),
  platedSymbol("PlusMinus", ["math", "operation"], [
    moving("plus", [ink("M7.5 8.5h9M12 4v9")], "rotate(15deg)", "turn", "12px 8.5px"),
    later(moving("minus", [ink("M7.5 18.5h9")], "scaleX(.9)", "type"), 100),
  ]),
  platedSymbol("Sigma", ["sum", "math"], [
    moving("sum", [ink("M17.5 7V5.5a1 1 0 0 0-1-1H6.5l6 7.5-6 7.5h10a1 1 0 0 0 1-1V17")], "scale(.94)", "squash"),
  ]),
  symbol("Cake", ["birthday", "party"], [
    { id: "cake", shapes: [rect(4, 11, 16, 9.5, "medium"), groove("M4 15c1.33 1.33 2.67 1.33 4 0s2.67-1.33 4 0 2.67 1.33 4 0 2.67-1.33 4 0"), ink("M12 11V8.5")] },
    moving("flame", [path("M12 3.5c.9 1.1 1.4 1.9 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.7.5-1.5 1.4-2.6Z")], "scale(1.12)", "wiggle", "12px 7.5px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("Coffee", ["drink", "cafe"], [
    { id: "cup", shapes: [path("M5.5 9h9a1 1 0 0 1 1 1v4a4.5 4.5 0 0 1-4.5 4.5H9A4.5 4.5 0 0 1 4.5 14v-4a1 1 0 0 1 1-1Z"), ink("M15.5 10.5h1.25a2.25 2.25 0 0 1 0 4.5H15.5")] },
    moving("steam", [ink("M8.5 3.5c-.75.75-.75 1.75 0 2.5M12 3.5c-.75.75-.75 1.75 0 2.5")], "translateY(-1px)", "float"),
  ], { type: "liquid", from: "bottom" }),
  platedSymbol("Contactless", ["contactless payment", "payment", "nfc"], [
    moving("near", [ink("M6.5 9.5a5 5 0 0 1 0 5M10 7.5a9 9 0 0 1 0 9")], "translateX(1px)", "pulse"),
    later(moving("far", [ink("M13.5 5.5a13 13 0 0 1 0 13M17 3.5a17 17 0 0 1 0 17")], "translateX(1px)", "pulse"), 100),
  ]),
  symbol("Door", ["entry", "room"], [
    { id: "floor", shapes: [ink("M3.5 20.5h17")] },
    moving("door", [path("M6.5 20.5V5.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15Z"), dot(14.5, 12.5)], "rotate(-4deg)", "tilt", "6.5px 20.5px"),
  ], sweep),
  symbol("Factory", ["industry", "building"], [
    moving("factory", [path("M3.5 19v-8.5a1 1 0 0 1 1.55-.83L9.5 12.5v-2a1 1 0 0 1 1.55-.83L15.5 12.5V5A1.5 1.5 0 0 1 17 3.5h2A1.5 1.5 0 0 1 20.5 5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19Z"), groove("M7 16.5h1.5M11 16.5h1.5M15 16.5h1.5")], "translateY(-1px)", "bounce", "12px 20.5px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("Hammer", ["tool", "build"], [
    moving("hammer", [path(turnedRect(14, 8.5, 11.5, 4.5, 45, 1.5)), path(turnedRect(8.75, 13.75, 10.5, 3, -45, 1.5))], "rotate(-10deg)", "tilt", "5px 18px"),
  ], sweep),
  symbol("TShirt", ["shirt", "clothing"], [
    moving("shirt", [path("M9 4a3 3 0 0 0 6 0l4.1 1.55a1 1 0 0 1 .58.6l.95 2.95a1 1 0 0 1-.6 1.25L18 11.25V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19v-7.75l-2.03-.9a1 1 0 0 1-.6-1.25l.95-2.95a1 1 0 0 1 .58-.6Z")], "scaleY(.94)", "squash", "12px 20.5px"),
  ], { type: "liquid", from: "top" }),
  symbol("Toolbox", ["tools", "case"], [
    moving("box", [rect(3.5, 8, 17, 12, "medium"), groove("M3.5 13h17"), outlined(rect(10.5, 11.5, 3, 3, "small"), "knockLine"), ink("M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2")], "translateY(-1px)", "bounce", "12px 20px"),
  ], sweep),
  symbol("Warehouse", ["storage", "building"], [
    { id: "barn", shapes: [path("M3.5 9.2a1.5 1.5 0 0 1 .8-1.33l7-3.7a1.5 1.5 0 0 1 1.4 0l7 3.7a1.5 1.5 0 0 1 .8 1.33V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19Z")] },
    moving("shutter", [groove("M7.5 20.5v-8h9v8M7.5 15.5h9")], "scaleY(.9)", "level", "12px 12.5px"),
  ], { type: "liquid", from: "bottom" }),
  platedSymbol("CornerUpRight", ["arrow bend up right", "turn", "forward"], [
    moving("arrow", [ink("M5 19.5V14a5 5 0 0 1 5-5h9.5M15 4.5 19.5 9 15 13.5")], "translateX(1px)", "push-right"),
  ]),
  platedSymbol("ArrowDownLeft", ["diagonal", "back"], [
    moving("shaft", [ink("M19 5 5 19M16 19H5V8")], "translate(-1px,1px)", "push-down-left"),
  ]),
  platedSymbol("ArrowDownRight", ["diagonal", "next"], [
    moving("shaft", [ink("M5 5l14 14M8 19h11V8")], "translate(1px,1px)", "push-down-right"),
  ]),
  platedSymbol("ArrowUpLeft", ["diagonal", "back"], [
    moving("shaft", [ink("M19 19 5 5M16 5H5v11")], "translate(-1px,-1px)", "push-up-left"),
  ]),
];
