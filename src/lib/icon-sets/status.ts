import type { IconDef, Shape } from "../icon-model.ts";
import { path, circle, rect, line, radial, disc, cut, groove, moving, symbol, bloom, sweep, grow, ink, dot } from "../icon-kit.ts";

// Open marks that stand alone in outline and shrink into cut-outs of the plate when filled.
const mark = (s: Shape): Shape => ({ ...s, role: "knockLine", attrs: { ...s.attrs, transform: grow(0.7) }, bare: "scale(1)" });

const glass = "M7.5 4.25h9V7.5Q16.5 10 12.75 12 16.5 14 16.5 16.5v3.25h-9V16.5Q7.5 14 11.25 12 7.5 10 7.5 7.5Z";
const shield = "M12 3.5 19.5 6.5V11Q19.5 17 12 20.5 4.5 17 4.5 11V6.5Z";
const bell = "M12 4a5.5 5.5 0 0 0-5.5 5.5v2.7L5.2 14.5a1 1 0 0 0 .87 1.5h11.86A1 1 0 0 0 18.8 14.5l-1.3-2.3V9.5A5.5 5.5 0 0 0 12 4Z";

export const icons: IconDef[] = [
  symbol("Ban", ["block", "forbidden", "prohibited", "not allowed"], [
    moving("rim", [disc()], "none", "ban-rim"),
    moving("bar", [
      { ...groove("M6.25 6.25 17.75 17.75"), only: "outline" },
      { ...cut("M8.52 7.11A6 6 0 0 1 16.89 15.48Z"), only: "filled" },
      { ...cut("M15.48 16.89A6 6 0 0 1 7.11 8.52Z"), only: "filled" },
    ], "rotate(-10deg)", "ban-bar"),
  ], bloom),
  symbol("Hourglass", ["timer", "wait", "pending", "sand timer"], [
    moving("frame", [path(glass), line(6, 4.25, 18, 4.25), line(6, 19.75, 18, 19.75)], "rotate(12deg)", "hourglass-frame"),
    moving("sand", [cut("M9 18.25Q12 13.5 15 18.25Z")], "rotate(12deg)", "hourglass-sand"),
    { id: "stream", fx: true, origin: "12px 12.75px", click: "mi-hourglass-stream 720ms ease-in-out", shapes: [line(12, 12.75, 12, 15.5)] },
  ], { type: "liquid", from: "top" }),
  symbol("Loader", ["loading", "spinner", "progress", "busy"], [
    { id: "plate", shapes: [{ ...disc(), role: "plate" }] },
    moving("dashes", radial(8, 4.25, 8.25).map(mark), "rotate(12deg)", "loader-dashes"),
  ], bloom),
  symbol("WifiOff", ["offline", "disconnected", "no internet", "wireless off"], [
    moving("far", [ink("M5 10.5a10 10 0 0 1 14 0")], "scale(.92)", "wifioff-far", "12px 18px"),
    moving("near", [ink("M8 14a5.5 5.5 0 0 1 8 0")], "scale(.9)", "wifioff-near", "12px 18px"),
    { id: "source", shapes: [circle(12, 18, 1.6)] },
    moving("slash", [line(4.5, 4.5, 19.5, 19.5)], "scale(1.05)", "wifioff-slash", "4.5px 4.5px"),
  ], bloom),
  symbol("Signal", ["reception", "cellular", "bars", "strength"], [
    moving("one", [rect(3.75, 16.5, 2.5, 3.5, "small")], "scaleY(1.08)", "signal-one", "5px 20px"),
    moving("two", [rect(8.4, 13, 2.5, 7, "small")], "scaleY(1.08)", "signal-two", "9.65px 20px"),
    moving("three", [rect(13.1, 9.25, 2.5, 10.75, "small")], "scaleY(1.08)", "signal-three", "14.35px 20px"),
    moving("four", [rect(17.75, 5.5, 2.5, 14.5, "small")], "scaleY(1.08)", "signal-four", "19px 20px"),
  ], sweep),
  symbol("Bug", ["issue", "error", "debug", "insect"], [
    moving("shell", [
      path("M12 10c-2.5 0-4.5 2-4.5 4.5v1a4.5 4.5 0 0 0 9 0v-1C16.5 12 14.5 10 12 10Z"),
      circle(12, 6.25, 1.75),
      ink("M10.75 5 9.25 3.5M13.25 5l1.5-1.5"),
      groove("M12 12.75v5.75"),
    ], "translate(0px,-.5px)", "bug-shell", "12px 15px"),
    moving("lead", [ink("M7.9 12.5 5.25 10.75M16.5 15.25h3M8.1 18l-2.6 1.75")], "translate(0px,-.5px) rotate(5deg)", "bug-lead", "12px 15px"),
    moving("trail", [ink("M16.1 12.5l2.65-1.75M7.5 15.25h-3M15.9 18l2.6 1.75")], "translate(0px,-.5px) rotate(-5deg)", "bug-trail", "12px 15px"),
  ]),
  symbol("ShieldAlert", ["security warning", "threat", "risk", "protection"], [
    moving("shield", [path(shield)], "scaleY(.96)", "shieldalert-shield", "12px 20.5px"),
    moving("mark", [groove("M12 8v4.25")], "translate(0px,-.75px)", "shieldalert-mark"),
    moving("point", [dot(12, 15.25)], "scale(1.2)", "shieldalert-point", "12px 15.25px"),
  ]),
  symbol("Zap", ["lightning", "power", "flash", "energy", "instant"], [
    moving("bolt", [path("M13.5 3.75 5.5 13.25h6l-1 7 8-9.5h-6Z")], "translate(.5px,-1px)", "zap-bolt"),
    { id: "flash", fx: true, click: "mi-zap-flash 720ms ease-in-out",
      shapes: [ink("M6.5 7.5 4.75 6.25M8.75 5 7.75 3.5M17.5 16.5l1.75 1.25M15.25 19l1 1.5")] },
  ], { type: "liquid", from: "top" }),
  symbol("BellOff", ["notifications off", "mute", "silent", "do not disturb"], [
    moving("bell", [path(bell), ink("M10 19.25a2 1.5 0 0 0 4 0")], "rotate(6deg)", "belloff-bell", "12px 4px"),
    moving("slash", [
      line(4.5, 4.5, 19.5, 19.5),
      { ...groove("M8 5.31 18.5 15.81"), swMul: 0.9, only: "filled" },
    ], "scale(1.06)", "belloff-slash"),
  ]),
  symbol("Flag", ["report", "milestone", "mark", "country"], [
    { id: "pole", shapes: [line(5.5, 4, 5.5, 20.5)] },
    moving("cloth", [path("M5.5 5Q8.5 3 12 5T18.5 5V13.5Q15.5 15.5 12 13.5T5.5 13.5Z")], "skewY(-4deg)", "flag-cloth", "5.5px 9.25px"),
  ], sweep),
];
