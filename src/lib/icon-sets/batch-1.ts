import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, line, disc, tile, groove, ink, dot, moving, later, symbol, platedSymbol, bloom, sweep } from "../icon-kit.ts";

const shield = "M12 3.5 19.5 6.5V11Q19.5 17 12 20.5 4.5 17 4.5 11V6.5Z";
const heart = "M12 19.25c-.3 0-.6-.1-.85-.28C8.6 17.2 4 13.9 4 9.6 4 7.05 5.95 5 8.35 5c1.5 0 2.85.75 3.65 2 .8-1.25 2.15-2 3.65-2C18.05 5 20 7.05 20 9.6c0 4.3-4.6 7.6-7.15 9.37-.25.18-.55.28-.85.28Z";
const eyeLid = "M3.5 12Q12 -.5 20.5 12 12 24.5 3.5 12Z";
const person = [circle(9.5, 8, 3), path("M3.5 19.2c0-3.1 2.7-5.45 6-5.45s6 2.35 6 5.45a.8.8 0 0 1-.8.8H4.3a.8.8 0 0 1-.8-.8Z")];
const phone = "M4 7a3 3 0 0 1 3-3h1.5q.8 0 1.1.9l1.1 3.4q.2.7-.4 1.3l-1.6 1.6q1.5 2.8 4.1 4.1l1.6-1.6q.6-.6 1.3-.4l3.4 1.1q.9.3.9 1.1V17a3 3 0 0 1-3 3A14 14 0 0 1 4 7Z";
const page = "M5 6a2 2 0 0 1 2-2h6l6 6v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z";
const openBook = "M12 7.25C10.5 5.6 8.25 5 5.5 5.1a1 1 0 0 0-1 1v11.15a.75.75 0 0 0 .8.75c2.95-.1 5.15.55 6.7 2.25 1.55-1.7 3.75-2.35 6.7-2.25a.75.75 0 0 0 .8-.75V6.1a1 1 0 0 0-1-1C15.75 5 13.5 5.6 12 7.25Z";
const quote = (x: number) => `M${x} 6.5h1.5a2.5 2.5 0 0 1 2.5 2.5v2.5c0 3.4-2 5.8-5.4 6.45a.45.45 0 0 1-.4-.77c1-.95 1.55-2.05 1.7-3.18H${x}a2.5 2.5 0 0 1-2.5-2.5V9a2.5 2.5 0 0 1 2.5-2.5Z`;
const sparkle = (x: number, y: number, r: number) => {
  const k = (v: number) => +(v * r).toFixed(2);
  return `M${x} ${y - r}c${k(.08)} ${k(.67)} ${k(.33)} ${k(.92)} ${r} ${r}c${k(-.67)} ${k(.08)} ${k(-.92)} ${k(.33)} ${-r} ${r}c${k(-.08)} ${k(-.67)} ${k(-.33)} ${k(-.92)} ${-r} ${-r}c${k(.67)} ${k(-.08)} ${k(.92)} ${k(-.33)} ${r} ${-r}Z`;
};

export const icons: IconDef[] = [
  platedSymbol("ChevronUp", ["expand", "previous"], [
    moving("tip", [ink("M5 15.5l7-7 7 7")], "translate(0px,-1.5px)", "chevronup-tip"),
  ]),
  platedSymbol("ChevronDown", ["collapse", "next"], [
    moving("tip", [ink("M5 8.5l7 7 7-7")], "translate(0px,1.5px)", "chevrondown-tip"),
  ]),
  platedSymbol("ChevronLeft", ["back", "previous"], [
    moving("tip", [ink("M15.5 5l-7 7 7 7")], "translate(-1.5px,0px)", "chevronleft-tip"),
  ]),
  platedSymbol("ChevronRight", ["next", "forward"], [
    moving("tip", [ink("M8.5 5l7 7-7 7")], "translate(1.5px,0px)", "chevronright-tip"),
  ]),
  platedSymbol("ChevronsRight", ["forward", "skip"], [
    moving("trail", [ink("M5 5.5l6.5 6.5L5 18.5")], "translate(1px,0px)", "push-right"),
    later(moving("lead", [ink("M12.5 5.5 19 12l-6.5 6.5")], "translate(1.5px,0px)", "push-right"), 80),
  ]),
  platedSymbol("ChevronsUpDown", ["sort", "select"], [
    moving("upper", [ink("M7 9.5 12 4.5l5 5")], "translate(0px,-1px)", "push-up"),
    moving("lower", [ink("M7 14.5l5 5 5-5")], "translate(0px,1px)", "push-down"),
  ]),
  platedSymbol("ArrowUpRight", ["external", "diagonal"], [
    moving("shaft", [ink("M5 19 19 5M8 5h11v11")], "translate(1px,-1px)", "push-diag"),
  ]),
  platedSymbol("Scan", ["capture", "focus"], [
    moving("frame", [ink("M4 8.5V7a3 3 0 0 1 3-3h1.5M15.5 4H17a3 3 0 0 1 3 3v1.5M20 15.5V17a3 3 0 0 1-3 3h-1.5M8.5 20H7a3 3 0 0 1-3-3v-1.5")], "scale(1.06)", "snap"),
    moving("beam", [ink("M7.5 12h9")], "scaleX(1.15)", "type"),
  ]),
  platedSymbol("Undo2", ["reverse", "return"], [
    moving("arrow", [ink("M9 14 4.5 9.5 9 5M4.5 9.5h9.5a5.25 5.25 0 0 1 0 10.5H11")], "translate(-1px,0px)", "push-left"),
  ]),
  symbol("BadgeCheck", ["verified", "approval"], [
    moving("seal", [path("M9.32 5.53A3.4 3.4 0 0 1 14.68 5.53A3.4 3.4 0 0 1 18.47 9.32A3.4 3.4 0 0 1 18.47 14.68A3.4 3.4 0 0 1 14.68 18.47A3.4 3.4 0 0 1 9.32 18.47A3.4 3.4 0 0 1 5.53 14.68A3.4 3.4 0 0 1 5.53 9.32A3.4 3.4 0 0 1 9.32 5.53Z")], "rotate(22.5deg)", "snap"),
    moving("tick", [groove("M8.75 12.25l2.25 2.25 4.25-4.5")], "scale(1.1)", "tick", "11.5px 12.5px"),
  ], bloom),
  symbol("Circle", ["round", "shape"], [
    moving("rim", [disc()], "scale(1.06)", "squash"),
  ], bloom),
  symbol("Square", ["box", "shape"], [
    moving("face", [tile()], "rotate(8deg)", "tilt"),
  ], bloom),
  symbol("Dot", ["point", "indicator"], [
    moving("point", [circle(12, 12, 3.5)], "scale(1.15)", "pulse"),
  ], bloom),
  symbol("Sparkles", ["magic", "shine"], [
    moving("star", [path(sparkle(10, 12.5, 6))], "scale(1.08)", "beat", "10px 12.5px"),
    later(moving("glint", [path(sparkle(17.5, 5.75, 2.25))], "scale(1.2)", "pulse", "17.5px 5.75px"), 120),
    later(moving("spark", [circle(17.5, 17.5, 1)], "scale(1.3)", "pulse", "17.5px 17.5px"), 220),
  ], bloom),
  symbol("WandSparkles", ["magic", "assistant"], [
    moving("wand", [path("M4.6 17.9 14.4 8.1a1.5 1.5 0 0 1 2.1 0l.4.4a1.5 1.5 0 0 1 0 2.1L7.1 20.4a1.5 1.5 0 0 1-2.1 0l-.4-.4a1.5 1.5 0 0 1 0-2.1Z"), groove("M12.75 9.75l2.5 2.5")], "rotate(-8deg)", "tilt", "5.5px 19.5px"),
    later(moving("glints", [path(sparkle(8, 6.5, 2.75)), path(sparkle(18, 15.25, 2.25))], "scale(1.15)", "pulse"), 120),
  ], sweep),
  symbol("EyeOff", ["hidden", "privacy"], [
    moving("lid", [path(eyeLid), circle(12, 12, 2.5, "knockLine")], "scaleY(.85)", "eyeoff-lid"),
    moving("slash", [
      line(4.5, 4.5, 19.5, 19.5),
      { ...groove("M6.75 4.25 19.75 17.25"), swMul: 0.9, only: "filled" },
    ], "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ], bloom),
  symbol("Delete", ["backspace", "erase"], [
    moving("key", [path("M9.2 5h8.3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9.2a2 2 0 0 1-1.53-.71l-3.62-4.3a1.5 1.5 0 0 1 0-1.94l3.62-4.3A2 2 0 0 1 9.2 5Z")], "translate(-1px,0px)", "push-left"),
    moving("cross", [groove("M11.5 9.5l5 5M16.5 9.5l-5 5")], "rotate(90deg)", "turn", "14px 12px"),
  ], sweep),
  symbol("BrushCleaning", ["sweep", "clear"], [
    moving("brush", [
      ink("M12 3.5V9"), rect(8, 9, 8, 4, "small"),
      path("M7.25 13h9.5l.9 6.4a1 1 0 0 1-1 1.1H7.35a1 1 0 0 1-1-1.1Z"), groove("M10 16.5v4M14 16.5v4"),
    ], "rotate(-8deg)", "ring", "12px 3.5px"),
  ], { type: "liquid", from: "top" }),
  symbol("Bot", ["robot", "assistant"], [
    moving("head", [rect(4.5, 8, 15, 12, "large"), ink("M12 4.5V8M4.5 14h-1M19.5 14h1")], "rotate(-6deg)", "wiggle", "12px 20px"),
    moving("eyes", [groove("M9.5 12.75v1.5M14.5 12.75v1.5")], "scaleY(.4)", "blink", "12px 13.5px"),
  ]),
  symbol("PhoneCall", ["ring", "call"], [
    moving("handset", [path(phone)], "rotate(-12deg)", "ring"),
    moving("waves", [ink("M14 3.75A6.25 6.25 0 0 1 20.25 10M14 7a3 3 0 0 1 3 3")], "scale(1.1)", "pulse", "14px 10px"),
  ]),
  symbol("Quote", ["citation", "speech"], [
    moving("left", [path(quote(7))], "translate(0px,-1px)", "drop"),
    later(moving("right", [path(quote(15.5))], "translate(0px,-1px)", "drop"), 100),
  ], sweep),
  platedSymbol("Languages", ["translate", "locale"], [
    moving("script", [ink("M4 6.5h9M8.5 4.5v2M11 6.5c-.5 3.5-2.75 6.5-6.5 8M6.5 9.5c1 2 2.75 3.75 5 4.75")], "translate(-1px,0px)", "push-left"),
    moving("letter", [ink("M12.5 20.5l3.5-8.5 3.5 8.5M13.75 17.5h4.5")], "translate(1px,0px)", "push-right"),
  ]),
  symbol("Newspaper", ["press", "news"], [
    moving("sheet", [path("M4 6.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v13.5H6.5A2.5 2.5 0 0 1 4 17.5Z"), ink("M17 9h1.5a2 2 0 0 1 2 2v6.5a2.5 2.5 0 0 1-2.5 2.5h-1")], "rotate(-3deg)", "tilt", "12px 20px"),
    moving("copy", [groove("M7.5 8h6M7.5 11.5h6M7.5 15h4")], "scaleX(.85)", "type", "7.5px 12px"),
  ]),
  symbol("UserPen", ["edit", "profile"], [
    moving("person", person, "translate(0px,-.5px)", "userpen-person", "9.5px 20px"),
    moving("pen", [path("M13.75 14.25l.45-2.2 4.05-4.05a1.25 1.25 0 0 1 1.77 1.77l-4.05 4.05Z")], "rotate(-10deg)", "userpen-pen", "13.75px 14.25px"),
  ]),
  symbol("UserCog", ["settings", "account"], [
    moving("person", person, "translate(0px,-.5px)", "nod", "9.5px 20px"),
    moving("cog", [path("M16.11 14.06L16.31 12.97L17.69 12.97L17.89 14.06A2.6 2.6 0 0 1 18.67 14.51L19.72 14.14L20.4 15.33L19.56 16.05A2.6 2.6 0 0 1 19.56 16.95L20.4 17.67L19.72 18.86L18.67 18.49A2.6 2.6 0 0 1 17.89 18.94L17.69 20.03L16.31 20.03L16.11 18.94A2.6 2.6 0 0 1 15.33 18.49L14.28 18.86L13.6 17.67L14.44 16.95A2.6 2.6 0 0 1 14.44 16.05L13.6 15.33L14.28 14.14L15.33 14.51A2.6 2.6 0 0 1 16.11 14.06Z"), circle(17, 16.5, 1, "knockLine")], "rotate(30deg)", "gear", "17px 16.5px"),
  ]),
  symbol("ShieldUser", ["security", "identity"], [
    moving("shield", [path(shield)], "scaleY(.96)", "shielduser-shield", "12px 20.5px"),
    moving("person", [circle(12, 10, 2, "knockLine"), groove("M8.75 15.75a3.25 2.75 0 0 1 6.5 0")], "translate(0px,-.75px)", "shielduser-person"),
  ]),
  symbol("IdCard", ["identity", "pass"], [
    moving("card", [rect(3.5, 5, 17, 14, "medium")], "rotate(-4deg)", "tilt"),
    moving("holder", [circle(8.5, 10.25, 1.75, "knockLine"), groove("M6 15.5a2.5 2 0 0 1 5 0")], "translate(0px,-.5px)", "nod"),
    moving("details", [groove("M13.5 10h3.5M13.5 13.5h2.5")], "scaleX(.8)", "type", "13.5px 12px"),
  ], sweep),
  platedSymbol("Handshake", ["deal", "agreement"], [
    moving("left", [ink("M3.5 8h2.5l3.25-1.75 2.75 1M3.5 14.5h2l4.5 4a1.25 1.25 0 0 0 1.75-1.75M9.25 16.25l2.5 2.25a1.25 1.25 0 0 0 1.75-1.75")], "translate(.75px,0px)", "push-right"),
    moving("right", [ink("M20.5 8H18l-3.5-1.5-4 3a1.4 1.4 0 0 0 1.9 2l2.1-1.5 3.5 3.25a1.25 1.25 0 0 1-1.75 1.75l-1.5-1.25M18 13h2.5")], "translate(-.75px,0px)", "push-left"),
  ]),
  symbol("HeartHandshake", ["care", "partnership"], [
    moving("heart", [path(heart)], "scale(1.06)", "hearthandshake-heart", "12px 19px"),
    moving("hands", [groove("M7.25 11.5h2.25l2-1.5a1.6 1.6 0 0 1 2 .1l3 2.65M10.75 13.5l1.5 1.4M12.75 12.6l1.5 1.4")], "translate(0px,-.5px)", "hearthandshake-hands"),
  ]),
  symbol("Store", ["shop", "retail"], [
    { id: "house", shapes: [path("M5.5 11.25V18a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-6.75"), groove("M10 20v-2.5a2 2 0 0 1 4 0V20")] },
    moving("awning", [path("M4.5 9 6 5.25A1.25 1.25 0 0 1 7.15 4.5h9.7a1.25 1.25 0 0 1 1.15.75L19.5 9a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0Z")], "scaleY(1.1)", "squash", "12px 4.5px"),
  ], { type: "liquid", from: "top" }),
  symbol("Ticket", ["pass", "event"], [
    moving("stub", [path("M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5Z")], "rotate(-6deg)", "tilt"),
    moving("tear", [groove("M14 8.75v.5M14 11.75v.5M14 14.75v.5")], "translate(0px,.5px)", "nod", "14px 12px"),
  ], sweep),
  symbol("HandCoins", ["donate", "pay"], [
    { id: "hand", shapes: [ink("M3.5 14.5h6.25a1.5 1.5 0 0 1 0 3H8.5M11.75 17.5h3.25l3.6-2.4a1.4 1.4 0 0 1 1.7 2.2l-3.8 3a2 2 0 0 1-1.25.45H3.5")] },
    moving("coin", [circle(15, 7.5, 3.5), groove("M15 6v3")], "translate(0px,-1px)", "bounce", "15px 11px"),
  ], { type: "liquid", from: "top" }),
  symbol("Gem", ["diamond", "jewel"], [
    moving("stone", [path("M7.6 5h8.8a1 1 0 0 1 .8.4l2.7 3.6a1 1 0 0 1-.05 1.27l-7.1 8.03a1 1 0 0 1-1.5 0l-7.1-8.03A1 1 0 0 1 4.1 9l2.7-3.6a1 1 0 0 1 .8-.4Z"), groove("M4.25 9.5h15.5M10 5.25 9 9.5l3 8.75 3-8.75-1-4.25")], "scaleX(.9)", "squash"),
  ], bloom),
  symbol("Crown", ["royal", "premium"], [
    moving("crown", [path("M4.6 8.4a.6.6 0 0 1 1-.5L9 11l2.5-5.1a.55.55 0 0 1 1 0L15 11l3.4-3.1a.6.6 0 0 1 1 .5l-1.4 9.1a1.75 1.75 0 0 1-1.73 1.5H7.73A1.75 1.75 0 0 1 6 17.5Z"), groove("M7 15.5h10")], "translate(0px,-1px)", "bounce", "12px 19px"),
  ], sweep),
  symbol("Trophy", ["winner", "cup"], [
    moving("cup", [path("M8.5 4h7a1 1 0 0 1 1 1v4.5a4.5 4.5 0 0 1-9 0V5a1 1 0 0 1 1-1Z"), ink("M7.5 6H6a2 2 0 0 0 0 4h1.75M16.5 6H18a2 2 0 0 1 0 4h-1.75")], "translate(0px,-1px)", "trophy-cup", "12px 14px"),
    { id: "base", shapes: [ink("M12 14v3.5"), rect(8, 17.5, 8, 3, "small")] },
  ]),
  symbol("Award", ["medal", "prize"], [
    moving("tails", [ink("M9 13.6 7.5 20l4.5-2 4.5 2-1.5-6.4")], "scaleY(1.08)", "award-tails", "12px 13.6px"),
    moving("medal", [circle(12, 9, 5.5), circle(12, 9, 2.5, "knockLine")], "scale(1.06)", "award-medal", "12px 9px"),
  ], { type: "bloom", cx: 12, cy: 9, r: 7 }),
  symbol("List", ["menu", "bullets"], [
    { id: "frame", shapes: [tile()] },
    moving("bullets", [dot(7.75, 8), dot(7.75, 12), dot(7.75, 16)], "translate(-.5px,0px)", "list-bullets"),
    moving("first", [groove("M10.5 8h6")], "scaleX(.85)", "list-first", "10.5px 8px"),
    moving("second", [groove("M10.5 12h6")], "scaleX(.7)", "list-second", "10.5px 12px"),
    moving("third", [groove("M10.5 16h4")], "scaleX(1.3)", "list-third", "10.5px 16px"),
  ], sweep),
  symbol("ListChecks", ["tasks", "complete"], [
    { id: "frame", shapes: [tile()] },
    moving("top", [groove("M7 8.25l1.25 1.25 2.25-2.5")], "scale(1.15)", "listchecks-top", "8.75px 8.25px"),
    moving("bottom", [groove("M7 15.25l1.25 1.25 2.25-2.5")], "scale(1.15)", "listchecks-bottom", "8.75px 15.25px"),
    moving("rows", [groove("M13 8.25h4M13 15.25h4")], "scaleX(.8)", "listchecks-rows", "13px 12px"),
  ], sweep),
  symbol("ListTodo", ["tasks", "checklist"], [
    { id: "boxes", shapes: [rect(4, 4.5, 6, 6, "small"), rect(4, 13.5, 6, 6, "small")] },
    moving("tick", [groove("M5.4 7.6l1.1 1.1 2.1-2.3")], "scale(1.15)", "tick", "7px 7.5px"),
    moving("rows", [ink("M13.5 7.5H20M13.5 16.5H20")], "scaleX(.8)", "type", "13.5px 12px"),
  ], sweep),
  symbol("NotebookPen", ["write", "journal"], [
    { id: "book", shapes: [rect(3.5, 3.5, 12, 17, "medium"), groove("M3.5 8h2M3.5 12h2M3.5 16h2")] },
    moving("pen", [path("M19 4.5a1.5 1.5 0 0 1 1.5 1.5v10.1a1 1 0 0 1-.14.5l-.93 1.55a.5.5 0 0 1-.86 0l-.93-1.55a1 1 0 0 1-.14-.5V6A1.5 1.5 0 0 1 19 4.5Z")], "rotate(-10deg)", "wiggle", "19px 18px"),
  ], sweep),
  symbol("GripVertical", ["move", "drag"], [
    moving("left", [circle(9, 6, 1.5), circle(9, 12, 1.5), circle(9, 18, 1.5)], "translate(0px,-1px)", "nod"),
    later(moving("right", [circle(15, 6, 1.5), circle(15, 12, 1.5), circle(15, 18, 1.5)], "translate(0px,1px)", "nod"), 90),
  ], bloom),
  symbol("FileSpreadsheet", ["sheet", "table"], [
    { id: "page", shapes: [path(page)] },
    moving("fold", [groove("M13 4v4a2 2 0 0 0 2 2h4")], "scale(.8)", "file-fold", "19px 10px"),
    moving("cells", [groove("M8.5 13h7M8.5 16.5h7M12 13v4")], "scale(1.08)", "snap", "12px 15px"),
  ]),
  symbol("Book", ["read", "volume"], [
    moving("cover", [path("M5.5 6.5a3 3 0 0 1 3-3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-9a3 3 0 0 0-3 3Z"), ink("M5.5 19.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2")], "rotate(-4deg)", "book-cover", "5.5px 20px"),
    moving("ribbon", [groove("M10 3.5V10l1.5-1.25L13 10V3.5")], "translate(0px,.75px)", "book-ribbon", "11.5px 3.5px"),
  ]),
  symbol("BookOpen", ["read", "pages"], [
    moving("pages", [path(openBook)], "scaleY(.94)", "squash", "12px 20px"),
    moving("spine", [groove("M12 7.25V20")], "scaleY(.9)", "nod", "12px 20px"),
  ], sweep),
  symbol("Library", ["books", "shelf"], [
    { id: "volumes", shapes: [rect(3.5, 4.5, 3.5, 15.5, "small"), rect(8.5, 4.5, 3.5, 15.5, "small")] },
    moving("volume", [path("M17.22 19.76L18.68 19.4A1 1 0 0 0 19.4 18.18L16.26 5.57A1 1 0 0 0 15.05 4.84L13.59 5.2A1 1 0 0 0 12.86 6.42L16.01 19.03A1 1 0 0 0 17.22 19.76Z")], "rotate(-6deg)", "wiggle", "16.5px 20px"),
  ], sweep),
];
