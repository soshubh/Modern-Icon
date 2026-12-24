import type { IconDef } from "../icon-model.ts";
import { path, circle, line, groove, ink, moving, later, symbol, platedSymbol } from "../icon-kit.ts";

const tack = "M14.49 5.27l4.24 4.24a1 1 0 0 1-.71 1.7L16.26 11.28l-2.83 2.83.35 3.32a1 1 0 0 1-.28.85L13.07 18.7a1 1 0 0 1-1.41 0l-6.36-6.36a1 1 0 0 1 0-1.41l.42-.43a1 1 0 0 1 .85-.28l3.32.35 2.83-2.83L12.79 5.98A1 1 0 0 1 14.49 5.27Z";
const needle = "M8.48 15.52 3.53 20.47";
const slash = [line(4.5, 4.5, 19.5, 19.5), { ...groove("M6.75 4.25 19.75 17.25"), swMul: 0.9, only: "filled" as const }];
const heading = { id: "letter", shapes: [ink("M4.5 6v12M11.5 6v12M4.5 12h7")] };
const align = (name: string, tags: string[], short: string, animation: string) => platedSymbol(name, tags, [
  { id: "long", shapes: [ink("M4.5 6h15M4.5 14h15")] },
  moving("short", [ink(short)], "scaleX(.9)", animation),
]);

export const icons: IconDef[] = [
  symbol("PushPin", ["pin", "attach"], [
    moving("tack", [path(tack), ink(needle)], "translate(1px,-1px)", "pin-land", "3.5px 20.5px"),
  ], { type: "liquid", from: "top" }),
  symbol("PushPinOff", ["push pin slash", "unpin", "remove"], [
    { id: "tack", shapes: [path(tack), ink(needle)] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ], { type: "liquid", from: "top" }),
  platedSymbol("TextAa", ["font", "case"], [
    moving("upper", [ink("M3.5 18 8 6l4.5 12M5.25 14h5.5")], "translateY(-1px)", "bounce", "8px 18px"),
    later(moving("lower", [{ ...circle(17.5, 15.25, 2.75), role: "stroke" }, ink("M20.25 12.5V18")], "translateY(-1px)", "bounce", "17.5px 18px"), 100),
  ]),
  align("TextAlignCenter", ["center", "paragraph"], "M7.5 10h9M7.5 18h9", "type"),
  align("TextAlignLeft", ["left", "paragraph"], "M4.5 10h9M4.5 18h9", "push-left"),
  align("TextAlignRight", ["right", "paragraph"], "M10.5 10h9M10.5 18h9", "push-right"),
  platedSymbol("TextB", ["bold", "font"], [
    moving("letter", [ink("M7 12h5.5a3.75 3.75 0 0 1 0 7.5H8a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1h4a3.75 3.75 0 0 1 0 7.5")], "scale(1.06)", "squash", "12px 19.5px"),
  ]),
  platedSymbol("TextHOne", ["heading", "title"], [
    heading,
    moving("one", [ink("M15.5 9.5 18 7.5V18")], "translateY(-1px)", "snap", "17px 12px"),
  ]),
  platedSymbol("TextHThree", ["heading", "title"], [
    heading,
    moving("three", [ink("M15.5 7.5h4.5l-2.75 3.5a3.25 3.25 0 1 1-2.25 5.75")], "translateY(-1px)", "snap", "17.75px 12px"),
  ]),
  platedSymbol("TextHTwo", ["heading", "title"], [
    heading,
    moving("two", [ink("M15.5 9.5a2.5 2.5 0 0 1 5 .25c0 1.25-1 2.25-5 8.25h5")], "translateY(-1px)", "snap", "18px 12px"),
  ]),
  platedSymbol("TextIndent", ["paragraph", "indent"], [
    { id: "lines", shapes: [ink("M4.5 5.5h15M11 10h8.5M11 14h8.5M4.5 18.5h15")] },
    moving("arrow", [ink("M4.5 9l3 3-3 3")], "translateX(1px)", "push-right"),
  ]),
  platedSymbol("TextItalic", ["italic", "font"], [
    moving("letter", [ink("M14 5.5 10 18.5M10.5 5.5h7M6.5 18.5h7")], "skewX(-6deg)", "tilt"),
  ]),
  platedSymbol("TextOutdent", ["paragraph", "outdent"], [
    { id: "lines", shapes: [ink("M4.5 5.5h15M11 10h8.5M11 14h8.5M4.5 18.5h15")] },
    moving("arrow", [ink("M7.5 9l-3 3 3 3")], "translateX(-1px)", "push-left"),
  ]),
  platedSymbol("Strikethrough", ["text strikethrough", "strike", "font"], [
    { id: "glyph", shapes: [ink("M16.5 7.5c-.6-1.8-2.4-3-4.5-3-2.5 0-4.5 1.5-4.5 3.5 0 1.5 1 2.6 3 3.5M8 16.5c.6 1.8 2.4 3 4.5 3 2.5 0 4.5-1.5 4.5-3.5 0-.9-.3-1.6-.9-2.25")] },
    moving("line", [ink("M4.5 12h15")], "scaleX(.9)", "type"),
  ]),
  platedSymbol("TextT", ["type", "font"], [
    moving("letter", [ink("M5.5 7.5v-2h13v2M12 5.5V19M9.5 19h5")], "scaleY(.94)", "squash", "12px 19px"),
  ]),
  platedSymbol("TextUnderline", ["underline", "font"], [
    moving("letter", [ink("M7.5 4.5V11a4.5 4.5 0 0 0 9 0V4.5")], "translateY(-1px)", "bounce", "12px 15.5px"),
    later(moving("line", [ink("M5.5 19.5h13")], "scaleX(.9)", "type"), 100),
  ]),
];
