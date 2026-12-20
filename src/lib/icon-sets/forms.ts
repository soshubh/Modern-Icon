import type { IconDef, Shape } from "../icon-model.ts";
import {
  bloom, circle, disc, dot, grow, groove, ink, line, moving, path, platedSymbol, rect, sweep, symbol, tile,
} from "../icon-kit.ts";

// Slider marks sit full size in outline and shrink into the plate when filled.
const mark = (shape: Shape): Shape => ({ ...shape, attrs: { ...shape.attrs, transform: grow(0.7) }, bare: "scale(1)" });

export const icons: IconDef[] = [
  symbol("Checkbox", ["check", "select", "option", "tick"], [
    moving("box", [tile()], "scale(.95)", "checkbox-box"),
    moving("tick", [groove("M8 12.25l2.75 2.75L16 9.5")], "scale(1.1)", "checkbox-tick", "11px 12.5px"),
  ], sweep),
  symbol("RadioButton", ["radio button", "option", "choice", "select"], [
    moving("ring", [disc()], "scale(.96)", "radiobutton-ring"),
    moving("dot", [circle(12, 12, 3.75, "knock")], "scale(1.12)", "radiobutton-dot"),
  ], bloom),
  symbol("Toggle", ["switch", "on off", "setting", "enable"], [
    { id: "track", shapes: [rect(3.5, 7, 17, 10, "large")] },
    moving("knob", [circle(15.5, 12, 3, "knock")], "translate(-1px,0px)", "toggle-knob", "15.5px 12px"),
  ], sweep),
  symbol("Sliders", ["adjust", "controls", "equalizer", "settings"], [
    { id: "plate", shapes: [{ ...tile(), role: "plate" }] },
    { id: "tracks", shapes: [groove("M4.5 6.5h15"), groove("M4.5 12h15"), groove("M4.5 17.5h15")].map(mark) },
    moving("top", [mark(circle(15, 6.5, 2, "knock"))], "translate(-1px,0px)", "sliders-top"),
    moving("middle", [mark(circle(8.5, 12, 2, "knock"))], "translate(1px,0px)", "sliders-middle"),
    moving("bottom", [mark(circle(13, 17.5, 2, "knock"))], "translate(-.5px,0px)", "sliders-bottom"),
  ], bloom),
  symbol("TextField", ["input", "text box", "type", "field"], [
    { id: "box", shapes: [rect(3.5, 6.5, 17, 11, "medium")] },
    moving("text", [groove("M7 12h4.5")], "scaleX(1.15)", "textfield-text", "7px 12px"),
    moving("caret", [groove("M14.25 9.25v5.5")], "translate(.5px,0px)", "textfield-caret", "14.25px 12px"),
  ], sweep),
  symbol("Dropdown", ["select", "menu", "picker", "options"], [
    { id: "box", shapes: [rect(3.5, 6.5, 17, 11, "medium"), groove("M7 12h4")] },
    moving("chevron", [groove("M14.5 11l1.75 1.75L18 11")], "translate(0px,.5px)", "dropdown-chevron", "16.25px 11.875px"),
  ], { type: "liquid", from: "top" }),
  platedSymbol("Asterisk", ["required", "mandatory", "star", "field"], [
    moving("arms", [ink("M12 4.5v15"), line(5.5, 8.25, 18.5, 15.75), line(5.5, 15.75, 18.5, 8.25)], "rotate(20deg)", "asterisk-arms"),
  ]),
  symbol("Key", ["password", "access", "unlock", "credentials"], [
    moving("key", [
      path("M12.32 10.75H19.25Q20.5 10.75 20.5 12V15.25Q20.5 16 19.75 16H18.75Q18 16 18 15.25V13.25H16.5V14.5Q16.5 15.25 15.75 15.25H15.25Q14.5 15.25 14.5 14.5V13.25H12.32A4.5 4.5 0 1 1 12.32 10.75Z"),
      circle(8, 12, 1.5, "knock"),
    ], "scaleY(.82)", "key-key"),
  ], sweep),
  symbol("Form", ["survey", "fields", "application", "sign up"], [
    { id: "page", shapes: [rect(5, 3.5, 14, 17, "medium"), dot(8.5, 8), dot(8.5, 12), dot(8.5, 16)] },
    moving("first", [groove("M11 8h4.5")], "scaleX(.85)", "form-first", "11px 8px"),
    moving("second", [groove("M11 12h4.5")], "scaleX(.85)", "form-second", "11px 12px"),
    moving("third", [groove("M11 16h3")], "scaleX(.85)", "form-third", "11px 16px"),
  ], { type: "liquid", from: "top" }),
  symbol("Signature", ["sign", "autograph", "contract", "approve"], [
    { id: "baseline", shapes: [ink("M4.5 19.25h15")] },
    moving("stroke", [ink("M4.5 16.5c1-3 2.5-6.5 3.75-6s-1 6 .25 6.25 2-3.5 3-3.5 .5 2.75 2 2.25")], "scaleX(.94)", "signature-stroke", "4.5px 14px"),
    moving("pen", [
      path("M13.5 15.5L14.21 12.67L17.74 9.14A1.5 1.5 0 0 1 19.86 11.26L16.33 14.79Z"),
      groove("M14.21 12.67L16.33 14.79"),
    ], "translate(-1px,.5px)", "signature-pen", "13.5px 15.5px"),
  ], sweep),
];
