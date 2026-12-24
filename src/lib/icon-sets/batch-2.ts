import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, line, disc, cut, groove, ink, dot, moving, later, symbol, platedSymbol, bloom, sweep } from "../icon-kit.ts";

const jet = "M18.01 5.99c.59.59.59 1.53 0 2.12l-3.36 3.36 1.81 6.76a1 1 0 0 1-.27.9l-.65.65a.5.5 0 0 1-.8-.12l-2.92-5.36-2.47 2.47.32 2.23a.5.5 0 0 1-.14.42l-.43.43a.4.4 0 0 1-.64-.1l-1.59-2.62-2.62-1.59a.4.4 0 0 1-.1-.64l.43-.43a.5.5 0 0 1 .42-.14l2.23.32 2.47-2.47-5.36-2.92a.5.5 0 0 1-.12-.8l.65-.65a1 1 0 0 1 .9-.27l6.76 1.81 3.36-3.36c.59-.59 1.53-.59 2.12 0Z";
const phone = "M4 7a3 3 0 0 1 3-3h1.5q.8 0 1.1.9l1.1 3.4q.2.7-.4 1.3l-1.6 1.6q1.5 2.8 4.1 4.1l1.6-1.6q.6-.6 1.3-.4l3.4 1.1q.9.3.9 1.1V17a3 3 0 0 1-3 3A14 14 0 0 1 4 7Z";
const chatBubble = "M9 4.5h6a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-4L5 20l.75-3.7A5 5 0 0 1 4 12.5v-3a5 5 0 0 1 5-5Z";
const star = "M12 4.25l2.35 4.8 5.3.77-3.83 3.73.9 5.27L12 16.33l-4.72 2.49.9-5.27-3.83-3.73 5.3-.77z";
const halfStar = "M12 4.25v12.08l-4.72 2.49.9-5.27-3.83-3.73 5.3-.77Z";
const solidDot = (x: number, y: number) => [
  { ...circle(x, y, 1.375, "knock"), only: "outline" as const },
  { ...circle(x, y, .75), only: "filled" as const },
];

// The original Cloud, raised to leave room for weather below it.
const highCloud = "M7.5 16a3.5 3.5 0 0 1-.5-6.97 5 5 0 0 1 9.6-1.4A4.25 4.25 0 0 1 16.25 16Z";
// The original Cloud at 78%, tucked into the lower left beside a sun or moon.
const lowCloud = "M6.73 18.83a2.73 2.73 0 0 1-.39-5.42 3.9 3.9 0 0 1 7.49-1.1 3.32 3.32 0 0 1-.27 6.52Z";
const brain = "M12 5.5A3 3 0 0 0 6.5 6a3 3 0 0 0-2 4.5 3.25 3.25 0 0 0 .5 5 3 3 0 0 0 3.5 3.25A2.5 2.5 0 0 0 12 18.5Za3 3 0 0 1 5.5.5 3 3 0 0 1 2 4.5 3.25 3.25 0 0 1-.5 5 3 3 0 0 1-3.5 3.25A2.5 2.5 0 0 1 12 18.5Z";
const calendar = [rect(4, 5.5, 16, 14.5, "medium"), line(5, 10.5, 19, 10.5, "knockLine"), line(8, 3.5, 8, 7), line(16, 3.5, 16, 7)];
const slash = [line(4.5, 4.5, 19.5, 19.5), { ...groove("M6.75 4.25 19.75 17.25"), swMul: 0.9, only: "filled" as const }];
const wave = (y: number) => `M3.5 ${y}c1.4 0 2.1-1 2.83-1.5a2.6 2.6 0 0 1 3 0C10.1 ${y - 1} 10.8 ${y} 12 ${y}s1.9-1 2.67-1.5a2.6 2.6 0 0 1 3 0c.73.5 1.43 1.5 2.83 1.5`;

export const icons: IconDef[] = [
  symbol("CalendarClock", ["appointment", "schedule"], [
    { id: "page", shapes: calendar },
    moving("hands", [circle(12, 15.25, 3, "knockLine"), groove("M12 13.75v1.5l1 .75")], "rotate(30deg)", "clock-turn", "12px 15.25px"),
  ], { type: "liquid", from: "top" }),
  symbol("CalendarCheck", ["event", "confirmed"], [
    { id: "page", shapes: calendar },
    moving("tick", [groove("M9.5 15l1.75 1.75 3.25-3.5")], "scale(1.1)", "tick", "12px 15px"),
  ], { type: "liquid", from: "top" }),
  platedSymbol("AudioWaveform", ["sound", "voice"], [
    moving("outer", [ink("M4.5 10.5v3M19.5 10.5v3")], "scaleY(1.3)", "level"),
    later(moving("inner", [ink("M8.25 7.5v9M15.75 8.5v7")], "scaleY(.8)", "level"), 80),
    later(moving("peak", [ink("M12 4.5v15")], "scaleY(.85)", "level"), 160),
  ]),
  symbol("Map", ["travel", "atlas"], [
    moving("paper", [path("M9 4.5 4.9 6.14a1.5 1.5 0 0 0-.9 1.37V18.6a.75.75 0 0 0 1.03.7L9 17.75l6 2.25 4.1-1.64a1.5 1.5 0 0 0 .9-1.37V5.9a.75.75 0 0 0-1.03-.7L15 6.75Z"), groove("M9 4.5v13.25M15 6.75V20")], "scaleX(.92)", "squash"),
  ], sweep),
  symbol("Compass", ["direction", "north"], [
    { id: "rim", shapes: [disc()] },
    moving("needle", [groove("M14.75 9.25 13.2 13.2 9.25 14.75l1.55-3.95Z")], "rotate(-20deg)", "wiggle"),
  ], bloom),
  symbol("Route", ["trip", "directions"], [
    { id: "stops", shapes: [circle(6.5, 6.5, 2.5), circle(17.5, 17.5, 2.5)] },
    moving("road", [ink("M9 6.5h6.25a3 3 0 0 1 0 6h-6.5a3 3 0 0 0 0 6H15")], "translate(.5px,0px)", "push-right"),
  ], bloom),
  symbol("Plane", ["flight", "travel"], [
    moving("jet", [path(jet)], "translate(1px,-1px)", "plane-jet"),
  ], sweep),
  symbol("Car", ["vehicle", "drive"], [
    moving("body", [
      path("M6 10.5l1.35-3.6A2.25 2.25 0 0 1 9.45 5.5h5.1a2.25 2.25 0 0 1 2.1 1.4L18 10.5Z"),
      rect(3.5, 10.5, 17, 6.5, "medium"), dot(7.25, 13.75), dot(16.75, 13.75),
      ink("M7 17.5v1.5M17 17.5v1.5"),
    ], "translateY(-1px)", "bounce", "12px 19px"),
  ], sweep),
  symbol("Rocket", ["launch", "space"], [
    moving("ship", [
      path("M12 3.5c2.75 2 4 5 4 8.5v3.5a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V12c0-3.5 1.25-6.5 4-8.5Z"), circle(12, 10, 1.5, "knockLine"),
      ink("M8 13l-2.5 2.5V18l2.5-1.5M16 13l2.5 2.5V18l-2.5-1.5"),
    ], "translateY(-1px)", "push-up"),
    later(moving("flame", [ink("M12 18.5v2")], "scaleY(1.3)", "level", "12px 18.5px"), 120),
  ], sweep),
  symbol("Lightbulb", ["idea", "light"], [
    moving("bulb", [path("M9.75 16.5a.75.75 0 0 1-.75-.75v-.5a1 1 0 0 0-.4-.8A6 6 0 1 1 15.4 14.45a1 1 0 0 0-.4.8v.5a.75.75 0 0 1-.75.75Z"), groove("M10.5 12l1.5 1.5 1.5-1.5")], "scale(1.05)", "pulse", "12px 10px"),
    { id: "base", shapes: [ink("M9.5 18.5h5M10.5 20.5h3")] },
  ]),
  symbol("Brain", ["mind", "thought"], [
    moving("lobes", [path(brain), groove("M12 5.5v13M8.5 10.5a2 2 0 0 0 2 2M15.5 10.5a2 2 0 0 1-2 2")], "scale(1.05)", "beat"),
  ], sweep),
  symbol("BrainCircuit", ["ai", "neural"], [
    { id: "lobes", shapes: [path(brain), groove("M12 5.5v13")] },
    moving("circuit", [groove("M8 9.5h1.5a1 1 0 0 1 1 1v3M16 14.5h-1.5a1 1 0 0 1-1-1v-3")], "scale(1.1)", "pulse"),
  ], sweep),
  symbol("GraduationCap", ["study", "degree"], [
    moving("cap", [path("M11.1 4.45a2 2 0 0 1 1.8 0l7.1 3.6a.5.5 0 0 1 0 .9l-7.1 3.6a2 2 0 0 1-1.8 0L4 8.95a.5.5 0 0 1 0-.9Z"), ink("M7 10.75V15c0 1.5 2.25 3 5 3s5-1.5 5-3v-4.25")], "translateY(-1px)", "bounce", "12px 18px"),
    later(moving("tassel", [ink("M20.25 8.5v6")], "rotate(10deg)", "ring", "20.25px 8.5px"), 120),
  ], sweep),
  symbol("FlaskConical", ["science", "lab"], [
    moving("flask", [path("M10 3.5v5.75L5.1 17.4A2 2 0 0 0 6.8 20.5h10.4a2 2 0 0 0 1.7-3.1L14 9.25V3.5"), ink("M8.5 3.5h7"), groove("M7.25 15h9.5")], "rotate(-8deg)", "tilt", "12px 20.5px"),
  ]),
  symbol("Palette", ["color", "paint"], [
    moving("tray", [path("M12 3.5a8.5 8.5 0 0 0 0 17 1.75 1.75 0 0 0 1.4-2.8 1.75 1.75 0 0 1 1.4-2.8h1.95a3.75 3.75 0 0 0 3.75-3.75C20.5 6.9 16.7 3.5 12 3.5Z")], "rotate(-8deg)", "tilt"),
    later(moving("colours", [dot(8, 11.5), dot(9.75, 7.75), dot(14.25, 7.75)], "scale(1.1)", "pulse"), 100),
  ], sweep),
  symbol("Wrench", ["tool", "repair"], [
    moving("jaw", [path("M17 4a4.75 4.75 0 0 0-5.9 6.25l-6.6 6.6a1.9 1.9 0 0 0 2.7 2.7l6.6-6.6A4.75 4.75 0 0 0 20 7l-2.75 2.75h-3v-3Z")], "rotate(-15deg)", "wiggle", "15.5px 8.5px"),
  ], sweep),
  symbol("Cpu", ["processor", "chip"], [
    { id: "package", shapes: [rect(6, 6, 12, 12, "medium"), ink("M9.5 3.5V6M14.5 3.5V6M9.5 18v2.5M14.5 18v2.5M3.5 9.5H6M3.5 14.5H6M18 9.5h2.5M18 14.5h2.5")] },
    moving("core", [groove("M10 9.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5Z")], "scale(1.15)", "pulse"),
  ], bloom),
  symbol("Leaf", ["nature", "plant"], [
    moving("blade", [path("M5.5 18.5C4 11 8.5 5 19.5 4.5c.5 11-5.5 15.5-14 14Z"), groove("M6.5 17.5 14 10"), ink("M3.5 20.5l2-2")], "rotate(-8deg)", "wiggle", "4.5px 19.5px"),
  ], sweep),
  symbol("Sprout", ["plant", "growth"], [
    { id: "stem", shapes: [ink("M12 20.5V12")] },
    moving("leaves", [path("M12 13.5C8 13.5 5 11 5 7c4 0 7 2.5 7 6.5Z"), path("M12 11c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6Z")], "scale(1.06)", "wiggle", "12px 13px"),
  ]),
  symbol("Flame", ["fire", "hot"], [
    moving("fire", [path("M12 3.5c3.75 3 6 6.25 6 9.75a6 6 0 0 1-12 0c0-2 .75-3.6 2-5 .3 1.6 1 2.6 2.25 3.1C10.1 8.5 10.6 5.8 12 3.5Z"), groove("M12 19.25a2.25 2.25 0 0 1-2.25-2.25c0-1.3 1-2.4 2.25-3.5 1.25 1.1 2.25 2.2 2.25 3.5A2.25 2.25 0 0 1 12 19.25Z")], "scaleY(1.06)", "wiggle", "12px 19.25px"),
  ]),
  symbol("Scale", ["balance", "justice"], [
    { id: "post", shapes: [ink("M12 4v16M8.5 20h7")] },
    moving("beam", [ink("M6 7.5h12"), path("M3.5 14.5 6 8.5l2.5 6a2.5 2.5 0 0 1-5 0Z"), path("M15.5 14.5 18 8.5l2.5 6a2.5 2.5 0 0 1-5 0Z")], "rotate(8deg)", "wiggle", "12px 7.5px"),
  ], sweep),
  platedSymbol("Utensils", ["food", "restaurant"], [
    moving("fork", [ink("M5 3.5V8a2.5 2.5 0 0 0 5 0V3.5M7.5 3.5v17")], "translateY(-1px)", "push-up"),
    later(moving("knife", [ink("M18.5 20.5V3.5c-2.5 1-4 3.5-4 7v2.5h4")], "translateY(-1px)", "push-up"), 100),
  ]),
  symbol("Atom", ["science", "physics"], [
    { id: "nucleus", shapes: [circle(12, 12, 1.75)] },
    moving("orbits", [
      ink("M3.5 12a8.5 3.25 0 1 1 17 0 8.5 3.25 0 1 1-17 0Z"),
      ink("M16.25 19.36A8.5 3.25 60 1 1 7.75 4.64 8.5 3.25 60 1 1 16.25 19.36Z"),
      ink("M16.25 4.64A8.5 3.25 -60 1 1 7.75 19.36 8.5 3.25 -60 1 1 16.25 4.64Z"),
    ], "rotate(30deg)", "turn"),
  ], { type: "bloom", cx: 12, cy: 12, r: 2 }),
  symbol("Bird", ["animal", "flight"], [
    moving("body", [path("M15 5a3 3 0 0 1 3 3v2.5a7 7 0 0 1-7 7H8.5l-4.25 2.25a.5.5 0 0 1-.7-.6L5 15.5a6.5 6.5 0 0 1 6-6.25l1-.25V8a3 3 0 0 1 3-3Z"), path("M18 7l2.5 1.25L18 9.5Z"), dot(15, 7.75), groove("M8.5 12.5c1.75 0 3.25.75 4.25 2.25")], "translateY(-1px)", "bounce", "11px 17.5px"),
    { id: "legs", shapes: [ink("M11 17.5v3M13.5 17v3.5")] },
  ], sweep),
  symbol("Cat", ["pet", "feline"], [
    moving("face", [path("M5 5.5a.75.75 0 0 1 1.2-.6L9.5 7.5h5l3.3-2.6a.75.75 0 0 1 1.2.6V13a7 7 0 0 1-14 0Z"), groove("M11 15.75l1 .75 1-.75")], "rotate(-6deg)", "wiggle", "12px 20px"),
    moving("eyes", [dot(9.5, 12.5), dot(14.5, 12.5)], "scaleY(.3)", "blink", "12px 12.5px"),
  ]),
  symbol("CloudFog", ["weather", "mist"], [
    { id: "cloud", shapes: [path(highCloud)] },
    moving("mist", [ink("M5.5 19.25h8M16 19.25h2.5")], "translateX(1px)", "push-right"),
  ]),
  symbol("CloudLightning", ["weather", "storm"], [
    { id: "cloud", shapes: [
      { ...path(highCloud), only: "outline" },
      { ...path("M7.5 16a3.5 3.5 0 0 1-.5-6.97 5 5 0 0 1 9.6-1.4A4.25 4.25 0 0 1 16.25 16H16C16 9.25 8 9.25 8 16Z"), only: "filled" },
    ] },
    moving("bolt", [ink("M12.5 13.5l-2 3.5h3l-2 3.5")], "translateY(1px)", "drop"),
  ]),
  symbol("CloudMoon", ["weather", "night"], [
    moving("moon", [path("M15.5 4A4 4 0 1 0 20 8.5 3.5 3.5 0 0 1 15.5 4Z")], "rotate(-12deg)", "wiggle", "16px 8px"),
    moving("cloud", [path(lowCloud)], "translateX(1px)", "float"),
  ], sweep),
  symbol("CloudRain", ["weather", "rain"], [
    { id: "cloud", shapes: [path(highCloud)] },
    moving("drops", [ink("M8.5 18.5l-.75 2M12.5 18.5l-.75 2M16.5 18.5l-.75 2")], "translateY(1px)", "drop"),
  ]),
  symbol("CloudSnow", ["weather", "winter"], [
    { id: "cloud", shapes: [path(highCloud)] },
    moving("flakes", [...solidDot(8.5, 19.5), ...solidDot(12.5, 19.5), ...solidDot(16.5, 19.5)], "translateY(1px)", "drop"),
  ]),
  symbol("CloudSun", ["weather", "day"], [
    moving("sun", [ink("M12.45 10.36A3.25 3.25 0 1 1 18.55 10.36M15.5 4.75v-1M12.32 6.82l-.7-.7M18.68 6.82l.7-.7")], "rotate(-10deg)", "wiggle", "15.5px 9.25px"),
    moving("cloud", [path(lowCloud)], "translateX(1px)", "float"),
  ], sweep),
  symbol("Dog", ["pet", "canine"], [
    { id: "face", shapes: [rect(6, 5.5, 12, 14.5, "large"), dot(9.5, 11.5), dot(14.5, 11.5), groove("M11 15h2l-1 1Z")] },
    moving("ears", [ink("M7 7.5C5 5.5 3.5 6 3.5 8.5s1 4 2.5 4.5M17 7.5c2-2 3.5-1.5 3.5 1s-1 4-2.5 4.5")], "scaleY(.9)", "flap", "12px 7px"),
  ]),
  symbol("Drop", ["water", "liquid"], [
    moving("drop", [path("M12 3.5c3 3.5 6.25 7.2 6.25 10.75a6.25 6.25 0 0 1-12.5 0C5.75 10.7 9 7 12 3.5Z"), groove("M9 14.5a3 3 0 0 0 2.25 2.75")], "translateY(-1px)", "drop", "12px 20.5px"),
  ]),
  symbol("Feather", ["write", "quill"], [
    moving("vane", [path("M19 5c-3-1.75-8.75-.5-11.25 3.5S5.5 15 6 18l5.25-.5c3.5-.5 6.25-2.5 7.75-6l-3.75.25 4-2.5C19.75 8 19.5 6.25 19 5Z"), groove("M6.5 17.5l8-8"), ink("M4 20l2.5-2.5")], "rotate(-8deg)", "tilt", "5px 19px"),
  ], sweep),
  symbol("Flower", ["nature", "bloom"], [
    moving("petals", [path("M8.75 6.37A4 4 0 0 1 15.25 6.37 4 4 0 0 1 18.5 12 4 4 0 0 1 15.25 17.63 4 4 0 0 1 8.75 17.63 4 4 0 0 1 5.5 12 4 4 0 0 1 8.75 6.37Z"), circle(12, 12, 2.25, "knockLine")], "rotate(30deg)", "turn"),
  ], bloom),
  symbol("Mountains", ["landscape", "hike"], [
    moving("range", [path("M4.69 16.79L9.1 8.6a1 1 0 0 1 1.76 0L14 14.5l1.6-2.67a1 1 0 0 1 1.72 0L19.57 16.89A1.5 1.5 0 0 1 18.19 19H6.01A1.5 1.5 0 0 1 4.69 16.79Z")], "scaleY(1.06)", "squash", "12px 19px"),
  ], { type: "liquid", from: "top" }),
  symbol("PawPrint", ["pet", "animal"], [
    moving("pad", [path("M7 16.25C7 13.4 9.25 11.5 12 11.5s5 1.9 5 4.75c0 2.75-2.5 3.5-5 2.75-2.5.75-5 0-5-2.75Z")], "scale(.94)", "squash", "12px 18px"),
    later(moving("toes", [circle(6, 11, 1.75), circle(9.5, 7, 1.75), circle(14.5, 7, 1.75), circle(18, 11, 1.75)], "translateY(-1px)", "nod"), 100),
  ], bloom),
  symbol("Planet", ["space", "saturn"], [
    { id: "globe", shapes: [circle(12, 12, 5.5)] },
    moving("ring", [ink("M16.61 7.56A9.25 2.75 -25 1 1 5.64 12.67")], "rotate(-8deg)", "wiggle"),
  ], bloom),
  platedSymbol("Snowflake", ["winter", "cold"], [
    moving("ice", [ink("M12 3.5v17M4.64 7.75l14.72 8.5M4.64 16.25l14.72-8.5M9.75 4.75 12 7l2.25-2.25M9.75 19.25 12 17l2.25 2.25")], "rotate(30deg)", "turn"),
  ]),
  symbol("SunDim", ["brightness", "light"], [
    moving("rays", [0, 45, 90, 135, 180, 225, 270, 315].flatMap(d => solidDot(+(12 + 7.5 * Math.cos(d * Math.PI / 180)).toFixed(2), +(12 + 7.5 * Math.sin(d * Math.PI / 180)).toFixed(2))), "rotate(45deg)", "spin"),
    moving("core", [circle(12, 12, 4)], "scale(1.1)", "pulse"),
  ], { type: "bloom", cx: 12, cy: 12, r: 4.75 }),
  symbol("SunHorizon", ["sunset", "dawn"], [
    { id: "horizon", shapes: [ink("M3.5 17.5h17M8 20.5h8")] },
    moving("sun", [path("M7 17.5a5 5 0 0 1 10 0Z"), ink("M12 6.5V8M5.5 10.75l1 1M18.5 10.75l-1 1")], "translateY(-1px)", "push-up", "12px 17.5px"),
  ], { type: "bloom", cx: 12, cy: 17.5, r: 5.5 }),
  symbol("Thermometer", ["temperature", "fever"], [
    { id: "tube", shapes: [path("M9.75 13.25V6a2.25 2.25 0 0 1 4.5 0v7.25a4 4 0 1 1-4.5 0Z")] },
    moving("mercury", [groove("M12 9v7.5")], "scaleY(1.2)", "level", "12px 16.5px"),
  ]),
  symbol("Tree", ["forest", "nature"], [
    { id: "trunk", shapes: [ink("M12 17v3.5")] },
    moving("crown", [path("M12 3.5a5 5 0 0 1 4.9 6A4 4 0 0 1 15 17H9a4 4 0 0 1-1.9-7.5A5 5 0 0 1 12 3.5Z"), groove("M12 17v-4M12 14.5l2-2")], "rotate(-5deg)", "wiggle", "12px 17px"),
  ]),
  symbol("Umbrella", ["rain", "shelter"], [
    { id: "handle", shapes: [ink("M12 13v5a2 2 0 0 1-4 0")] },
    moving("canopy", [path("M3.5 12.5a8.5 8.5 0 0 1 17 0 .5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5Z")], "rotate(-6deg)", "wiggle", "12px 13px"),
  ], { type: "liquid", from: "top" }),
  platedSymbol("Waves", ["water", "ocean"], [
    moving("first", [ink(wave(8))], "translateX(1px)", "push-right"),
    later(moving("second", [ink(wave(12))], "translateX(1px)", "push-right"), 80),
    later(moving("third", [ink(wave(16))], "translateX(1px)", "push-right"), 160),
  ]),
  platedSymbol("Wind", ["air", "breeze"], [
    moving("upper", [ink("M3.5 9h9.75a2.75 2.75 0 1 0-2.75-2.75")], "translateX(1px)", "push-right"),
    later(moving("lower", [ink("M3.5 13h14.25a2.75 2.75 0 1 1-2.75 2.75M3.5 17h6")], "translateX(1px)", "push-right"), 100),
  ]),
  symbol("ChatOff", ["chat slash", "mute", "conversation"], [
    { id: "bubble", shapes: [path(chatBubble)] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ]),
  platedSymbol("Hash", ["tag", "number"], [
    moving("bars", [ink("M4.5 9h15.5M4 15h15.5")], "translateX(1px)", "push-right"),
    moving("posts", [ink("M9.5 4 7.5 20M16.5 4l-2 16")], "rotate(6deg)", "tilt"),
  ]),
  symbol("Mailbox", ["post", "mail"], [
    { id: "box", shapes: [path("M7.5 7h9a4 4 0 0 1 4 4v6.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V11a4 4 0 0 1 4-4Z"), groove("M11.5 18.5V11a4 4 0 0 0-4-4M6 11.5h3"), ink("M12 18.5v2")] },
    moving("flag", [ink("M15 7V4h3v1.5h-3")], "rotate(-20deg)", "ring", "15px 7px"),
  ]),
  symbol("Numpad", ["digits", "keypad"], [
    moving("top", [circle(6, 6, 1.5), circle(12, 6, 1.5), circle(18, 6, 1.5)], "scale(1.1)", "pulse"),
    later(moving("middle", [circle(6, 12, 1.5), circle(12, 12, 1.5), circle(18, 12, 1.5)], "scale(1.1)", "pulse"), 80),
    later(moving("bottom", [circle(6, 18, 1.5), circle(12, 18, 1.5), circle(18, 18, 1.5)], "scale(1.1)", "pulse"), 160),
  ], bloom),
  symbol("PhoneDisconnect", ["hangup", "end"], [
    moving("receiver", [path("M3.75 13.6c4.6-4.4 11.9-4.4 16.5 0a1 1 0 0 1 .05 1.4l-1.6 1.75a1 1 0 0 1-1.15.25l-2.4-1.05a1 1 0 0 1-.6-.95l.05-1.6a10.5 10.5 0 0 0-5.2 0l.05 1.6a1 1 0 0 1-.6.95l-2.4 1.05a1 1 0 0 1-1.15-.25L3.7 15a1 1 0 0 1 .05-1.4Z")], "translateY(1px)", "push-down"),
  ]),
  symbol("PhoneIncoming", ["receive", "call"], [
    { id: "handset", shapes: [path(phone)] },
    moving("arrow", [ink("M20 4l-5 5M15 5v4h4")], "translate(-1px,1px)", "push-diag"),
  ]),
  symbol("PhoneOutgoing", ["dial", "call"], [
    { id: "handset", shapes: [path(phone)] },
    moving("arrow", [ink("M15 9l5-5M16 4h4v4")], "translate(1px,-1px)", "push-diag"),
  ]),
  symbol("PhoneOff", ["phone slash", "mute", "call"], [
    { id: "handset", shapes: [path(phone)] },
    moving("slash", [line(19.5, 4.5, 4.5, 19.5), { ...groove("M17.25 4.25 4.25 17.25"), swMul: 0.9, only: "filled" }], "scale(1.06)", "eyeoff-slash", "19.5px 4.5px"),
  ]),
  symbol("PhoneX", ["reject", "call"], [
    moving("handset", [path(phone)], "rotate(-12deg)", "ring"),
    moving("cross", [ink("M15 4l5 5M20 4l-5 5")], "rotate(90deg)", "turn", "17.5px 6.5px"),
  ]),
  symbol("StarHalf", ["rating", "review"], [
    moving("star", [ink(star), { ...cut(halfStar), only: "outline" }, { ...path(halfStar), only: "filled" }], "rotate(-12deg) scale(1.06)", "spin-pop"),
  ], { type: "bloom", cx: 12, cy: 12, r: 10 }),
  symbol("Sticker", ["label", "peel"], [
    { id: "sheet", shapes: [path("M15.5 20.5H8a4.5 4.5 0 0 1-4.5-4.5V8A4.5 4.5 0 0 1 8 3.5h8A4.5 4.5 0 0 1 20.5 8v7.5Z")] },
    moving("fold", [groove("M15.5 20.5V17a1.5 1.5 0 0 1 1.5-1.5h3.5")], "scale(.85)", "snap", "20.5px 20.5px"),
  ]),
  symbol("ThumbsDown", ["dislike", "feedback"], [
    moving("thumb", [rect(3.5, 4, 2.75, 10, "small"), path("M7.5 13.5 11 19.25a1.6 1.6 0 0 0 2.9-1.2L13 14.5h5a2 2 0 0 0 1.95-2.45l-1.4-6.1A2.5 2.5 0 0 0 16.1 4H7.5Z")], "rotate(8deg)", "wiggle", "5px 4px"),
  ]),
  symbol("Voicemail", ["message", "record"], [
    moving("reels", [circle(7, 12, 3.5), circle(17, 12, 3.5)], "scale(1.06)", "pulse"),
    { id: "tape", shapes: [ink("M7 15.5h10")] },
  ], bloom),
  symbol("AirplaneLanding", ["arrival", "flight"], [
    { id: "runway", shapes: [ink("M3.5 19.5h17")] },
    moving("plane", [path("M16.19 15.19C15.73 15.65 14.99 15.65 14.53 15.19L11.91 12.57L6.64 13.98A0.78 0.78 0 0 1 5.94 13.77L5.43 13.26A0.39 0.39 0 0 1 5.53 12.63L9.71 10.36L7.78 8.43L6.04 8.68A0.39 0.39 0 0 1 5.71 8.57L5.38 8.24A0.31 0.31 0 0 1 5.46 7.74L7.5 6.5L8.74 4.46A0.31 0.31 0 0 1 9.24 4.38L9.57 4.71A0.39 0.39 0 0 1 9.68 5.04L9.43 6.78L11.36 8.71L13.63 4.53A0.39 0.39 0 0 1 14.26 4.43L14.77 4.94A0.78 0.78 0 0 1 14.98 5.64L13.57 10.91L16.19 13.53C16.65 13.99 16.65 14.73 16.19 15.19Z")], "translate(1px,1px)", "push-diag"),
  ], sweep),
];
