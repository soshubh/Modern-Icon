import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, line, disc, tile, cut, groove, ink, dot, moving, later, symbol, platedSymbol, bloom, sweep } from "../icon-kit.ts";

const camera = "M4 9.5A2.5 2.5 0 0 1 6.5 7h1.3l1.1-1.65A1.5 1.5 0 0 1 10.15 4.7h3.7a1.5 1.5 0 0 1 1.25.65L16.2 7h1.3A2.5 2.5 0 0 1 20 9.5V17a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z";
const pin = "M19 10.5C19 15 12 20.5 12 20.5S5 15 5 10.5a7 7 0 0 1 14 0Z";
const heart = "M12 19.25c-.3 0-.6-.1-.85-.28C8.6 17.2 4 13.9 4 9.6 4 7.05 5.95 5 8.35 5c1.5 0 2.85.75 3.65 2 .8-1.25 2.15-2 3.65-2C18.05 5 20 7.05 20 9.6c0 4.3-4.6 7.6-7.15 9.37-.25.18-.55.28-.85.28Z";
const calendar = [rect(4, 5.5, 16, 14.5, "medium"), line(5, 10.5, 19, 10.5, "knockLine"), line(8, 3.5, 8, 7), line(16, 3.5, 16, 7)];
const slash = [line(4.5, 4.5, 19.5, 19.5), { ...groove("M6.75 4.25 19.75 17.25"), swMul: 0.9, only: "filled" as const }];

export const icons: IconDef[] = [
  symbol("AirplaneTakeoff", ["departure", "flight"], [
    { id: "runway", shapes: [ink("M3.5 19.5h17")] },
    moving("plane", [path("M16.81 5.19C17.28 5.66 17.28 6.42 16.81 6.89L14.12 9.58L15.57 14.98A0.8 0.8 0 0 1 15.35 15.7L14.83 16.22A0.4 0.4 0 0 1 14.19 16.13L11.86 11.84L9.88 13.82L10.13 15.6A0.4 0.4 0 0 1 10.02 15.94L9.68 16.28A0.32 0.32 0 0 1 9.17 16.2L7.9 14.1L5.8 12.83A0.32 0.32 0 0 1 5.72 12.32L6.06 11.98A0.4 0.4 0 0 1 6.4 11.87L8.18 12.12L10.16 10.14L5.87 7.81A0.4 0.4 0 0 1 5.78 7.17L6.3 6.65A0.8 0.8 0 0 1 7.02 6.43L12.42 7.88L15.11 5.19C15.58 4.72 16.34 4.72 16.81 5.19Z")], "translate(1px,-1px)", "plane-jet"),
  ], sweep),
  symbol("Bicycle", ["bike", "cycle"], [
    moving("wheels", [circle(7, 16, 3.5), circle(17, 16, 3.5)], "rotate(30deg)", "turn"),
    moving("frame", [ink("M7 16 10 9.5h5.5L17 16M10 9.5 12.75 16H7M15.5 9.5 14.75 7h-1.5M8.75 7.5h2.5")], "translateY(-.5px)", "nod"),
  ], bloom),
  symbol("Boat", ["ship", "sail"], [
    { id: "hull", shapes: [path("M5.22 16H18.78A1 1 0 0 1 19.65 17.49L18.65 19.25a1.5 1.5 0 0 1-1.3.75H6.65a1.5 1.5 0 0 1-1.3-.75L4.35 17.49A1 1 0 0 1 5.22 16Z")] },
    moving("sails", [path("M11.5 4.25a.5.5 0 0 1 .5.5v8.75H6.25a.5.5 0 0 1-.4-.8Z"), path("M13.75 6.5c2.5 1.75 4.25 4 4.75 7h-4.75Z")], "rotate(-5deg)", "wiggle", "12px 16px"),
  ], sweep),
  symbol("Bus", ["transport", "coach"], [
    moving("body", [rect(4.5, 3.5, 15, 15, "large"), groove("M4.5 11h15M8.5 6.75h7"), dot(8, 14.75), dot(16, 14.75), ink("M7.5 18.5v2M16.5 18.5v2")], "translateY(-1px)", "bounce", "12px 20.5px"),
  ], sweep),
  symbol("ChargingStation", ["energy", "vehicle"], [
    { id: "station", shapes: [rect(4, 3.5, 10, 17, "medium"), ink("M14 9.5h1.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V8.5l-2-2.5")] },
    moving("bolt", [groove("M9.75 7.5 7.75 11h3l-2 3.5")], "scale(1.1)", "pulse", "9px 11px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("FlagCheckered", ["finish", "race"], [
    { id: "pole", shapes: [line(5.5, 4, 5.5, 20.5)] },
    moving("cloth", [path("M5.5 5Q8.5 3 12 5T18.5 5V13.5Q15.5 15.5 12 13.5T5.5 13.5Z"), cut("M9 4.75h3.25v4.5H9ZM15.25 5.5h3.25v3.75h-3.25ZM5.5 9.25H9v4.25H5.5ZM12.25 9.25h3v4.25h-3Z")], "skewY(-4deg)", "flag-cloth", "5.5px 9.25px"),
  ], sweep),
  symbol("GasPump", ["fuel", "petrol"], [
    { id: "pump", shapes: [rect(4.5, 3.5, 9.5, 17, "medium"), groove("M7.25 7h4v3.5h-4Z")] },
    moving("hose", [ink("M14 10h1a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 0 3 0V8l-2-2.5")], "rotate(8deg)", "wiggle", "14px 10px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("Gps", ["locate", "position"], [
    { id: "ring", shapes: [circle(12, 12, 6), ink("M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5")] },
    moving("point", [circle(12, 12, 2.25, "knockLine")], "scale(1.2)", "pulse"),
  ], { type: "bloom", cx: 12, cy: 12, r: 6.5 }),
  symbol("Hospital", ["medical", "clinic"], [
    { id: "building", shapes: [rect(4.5, 3.5, 15, 17, "medium"), groove("M10 20.5V17a2 2 0 0 1 4 0v3.5")] },
    moving("cross", [groove("M12 7.5v5M9.5 10h5")], "scale(1.15)", "pulse", "12px 10px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("MapPinPlus", ["location", "add"], [
    moving("marker", [path(pin)], "translateY(-1px)", "pin-land"),
    moving("plus", [groove("M12 8v5M9.5 10.5h5")], "rotate(90deg)", "turn", "12px 10.5px"),
  ], { type: "bloom", cx: 12, cy: 10, r: 12 }),
  symbol("Motorcycle", ["bike", "motor"], [
    moving("bike", [circle(6.25, 16.5, 2.75), circle(17.75, 16.5, 2.75), path("M4 9.5h5l1.5-1.25H14L15 10l-3 4H9Z"), ink("M6.25 16.5H12l3-6.5 2.75 6.5M15 10l-1.5-4H11M15 9h3")], "translateY(-1px)", "bounce", "12px 19px"),
  ], bloom),
  symbol("NavigationArrow", ["direction", "location"], [
    moving("pointer", [path("M4.55 10.3 18.9 4.4a.55.55 0 0 1 .7.7L13.7 19.45a.55.55 0 0 1-1.03-.05L10.9 13.1 4.6 11.33a.55.55 0 0 1-.05-1.03Z")], "translate(1px,-1px)", "push-diag"),
  ], sweep),
  symbol("Signpost", ["direction", "road"], [
    { id: "post", shapes: [ink("M12 3.5V5M12 10v1M12 16v4.5")] },
    moving("boards", [path("M6 5h11.25a1 1 0 0 1 .7.3l1.7 1.7a.75.75 0 0 1 0 1l-1.7 1.7a1 1 0 0 1-.7.3H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"), path("M18 11H6.75a1 1 0 0 0-.7.3l-1.7 1.7a.75.75 0 0 0 0 1l1.7 1.7a1 1 0 0 0 .7.3H18a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1Z")], "rotate(-4deg)", "wiggle", "12px 10.5px"),
  ], sweep),
  symbol("SuitcaseRolling", ["luggage", "travel"], [
    moving("case", [rect(6, 7.5, 12, 11, "medium"), ink("M9.5 7.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2.5"), groove("M9.5 10.5v5M14.5 10.5v5"), circle(9, 20, .75), circle(15, 20, .75)], "rotate(-6deg)", "tilt", "12px 20px"),
  ], sweep),
  symbol("Tent", ["camp", "outdoors"], [
    moving("fabric", [path("M10.43 4.79A1.75 1.75 0 0 1 13.57 4.79L20.06 17.98A1.75 1.75 0 0 1 18.49 20.5L5.51 20.5A1.75 1.75 0 0 1 3.94 17.98Z"), groove("M8.75 20.5L11.12 16.12A1 1 0 0 1 12.88 16.12L15.25 20.5")], "scaleY(1.06)", "squash", "12px 20.5px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("TrafficCone", ["warning", "road"], [
    { id: "base", shapes: [ink("M4.5 19.75h15")] },
    moving("cone", [path("M10.75 4.25a1.3 1.3 0 0 1 2.5 0L17.1 16.7A1 1 0 0 1 16.14 18H7.86A1 1 0 0 1 6.9 16.7Z"), groove("M9.25 9.5h5.5M8 13.75h8")], "rotate(6deg)", "wiggle", "12px 18px"),
  ], sweep),
  symbol("Train", ["rail", "transit"], [
    moving("cabin", [rect(5, 3.5, 14, 13.5, "large"), groove("M5 10.5h14M12 3.5v7"), dot(8.5, 13.5), dot(15.5, 13.5)], "translateY(-1px)", "bounce", "12px 17px"),
    { id: "rails", shapes: [ink("M8 17l-2 3.5M16 17l2 3.5")] },
  ], sweep),
  symbol("CameraRotate", ["switch", "camera"], [
    { id: "body", shapes: [path(camera)] },
    moving("cycle", [groove("M14.5 13a2.5 2.5 0 0 0-4.6-1.35M9.5 13a2.5 2.5 0 0 0 4.6 1.35M9.9 10.15v1.5h1.5M14.1 15.85v-1.5h-1.5")], "rotate(45deg)", "turn", "12px 13px"),
  ], { type: "bloom", cx: 12, cy: 13, r: 11 }),
  symbol("CameraOff", ["camera slash", "photo", "disabled"], [
    { id: "body", shapes: [path(camera), circle(12, 13, 3.25, "knockLine")] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ], { type: "bloom", cx: 12, cy: 13, r: 11 }),
  symbol("Captions", ["closed captioning", "captions", "accessibility"], [
    { id: "screen", shapes: [rect(3.5, 5, 17, 14, "medium")] },
    moving("letters", [groove("M10.5 10.25a2.25 2.25 0 1 0 0 3.5M16.5 10.25a2.25 2.25 0 1 0 0 3.5")], "scale(1.08)", "snap"),
  ], sweep),
  symbol("Copyright", ["rights", "license"], [
    { id: "rim", shapes: [disc()] },
    moving("letter", [groove("M14.5 9.75a3.25 3.25 0 1 0 0 4.5")], "rotate(-15deg)", "wiggle"),
  ], bloom),
  platedSymbol("CornersIn", ["minimize", "shrink"], [
    moving("corners", [ink("M9 4v3a2 2 0 0 1-2 2H4M15 4v3a2 2 0 0 0 2 2h3M9 20v-3a2 2 0 0 0-2-2H4M15 20v-3a2 2 0 0 1 2-2h3")], "scale(.92)", "snap"),
  ]),
  platedSymbol("CornersOut", ["expand", "fullscreen"], [
    moving("corners", [ink("M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3")], "scale(1.06)", "pulse"),
  ]),
  symbol("FilmSlate", ["movie", "clapper"], [
    { id: "board", shapes: [rect(3.5, 11.5, 17, 9, "medium")] },
    moving("slate", [path("M4.53 7.85 18.2 4.2a1 1 0 0 1 1.22.71l.4 1.5a.5.5 0 0 1-.35.6L5.8 10.65a1 1 0 0 1-1.22-.7l-.4-1.5a.5.5 0 0 1 .35-.6Z"), groove("M8.25 6.9l1.75 2.2M12.5 5.75l1.75 2.2")], "rotate(-8deg)", "lid", "4.5px 10.5px"),
  ], { type: "liquid", from: "bottom" }),
  platedSymbol("Gif", ["loop", "animation"], [
    moving("letters", [ink("M9.5 9.25A3 3 0 0 0 4.5 11v2a3 3 0 0 0 5 2.25V12.5H7.5M12.5 8.5v7M16 15.5v-7h4M16 12h3")], "scale(1.06)", "snap"),
  ]),
  symbol("ImageBroken", ["photo", "error"], [
    { id: "frame", shapes: [rect(4, 4, 16, 16, "medium")] },
    moving("sun", [circle(9, 9, 1.4, "knock")], "translateY(-1px)", "image-sun"),
    moving("crack", [groove("M14 4l-2 4.5 3 2.5-2.5 4.5 1.5 4.5")], "translateX(.5px)", "clapper"),
  ]),
  symbol("MicrophoneOff", ["microphone slash", "mute", "voice"], [
    { id: "mic", shapes: [rect(8.5, 3.5, 7, 10, "medium"), ink("M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v3.5M9 20.5h6")] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ]),
  symbol("MiniPlayer", ["picture in picture", "video", "mini"], [
    { id: "screen", shapes: [ink("M10 19.5H6.5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3V10")] },
    moving("panel", [rect(12.5, 12.5, 8, 7, "small")], "translate(1px,1px)", "snap", "16.5px 16px"),
  ], sweep),
  symbol("PlayPause", ["media", "toggle"], [
    moving("triangle", [path("M3.5 7.2a1.5 1.5 0 0 1 2.3-1.27l6.6 5.35a.85.85 0 0 1 0 1.44l-6.6 5.35A1.5 1.5 0 0 1 3.5 16.8Z")], "translateX(1px)", "push-right"),
    later(moving("bars", [rect(14, 5.5, 2.5, 13, "small"), rect(18, 5.5, 2.5, 13, "small")], "scaleY(.9)", "snap"), 100),
  ], sweep),
  symbol("Playlist", ["music", "tracks"], [
    moving("lines", [ink("M3.5 6h13M3.5 10.5h9M3.5 15h5")], "scaleX(.9)", "type", "3.5px 10.5px"),
    later(moving("note", [circle(14, 17.5, 2.5), ink("M16.5 17.5V9.5l4-1")], "translateY(-1px)", "nod"), 100),
  ], bloom),
  symbol("Queue", ["next", "queue"], [
    moving("lines", [ink("M3.5 6h17M3.5 11h10M3.5 16h7")], "scaleX(.9)", "type", "3.5px 11px"),
    later(moving("play", [path("M15.5 13.2a.8.8 0 0 1 1.2-.7l3.4 2.1a.8.8 0 0 1 0 1.35l-3.4 2.1a.8.8 0 0 1-1.2-.7Z")], "translateX(1px)", "push-right"), 100),
  ], sweep),
  platedSymbol("Repeat", ["loop", "cycle"], [
    moving("arrows", [ink("M17 3.5l3 3-3 3M20 6.5H8a4 4 0 0 0-4 4v1M7 20.5l-3-3 3-3M4 17.5h12a4 4 0 0 0 4-4v-1")], "rotate(30deg)", "turn"),
  ]),
  platedSymbol("RepeatOnce", ["loop", "single"], [
    moving("arrows", [ink("M17 3.5l3 3-3 3M20 6.5H8a4 4 0 0 0-4 4v1M7 20.5l-3-3 3-3M4 17.5h12a4 4 0 0 0 4-4v-1")], "rotate(30deg)", "turn"),
    moving("one", [ink("M11 10.5l1.25-1v5.5")], "scale(1.15)", "snap"),
  ]),
  platedSymbol("Shuffle", ["random", "mix"], [
    moving("rise", [ink("M3.5 17.5h2.75a4 4 0 0 0 3.3-1.75l4.9-7.5a4 4 0 0 1 3.3-1.75h2.75M17.5 3.75l3 2.75-3 2.75")], "translateX(1px)", "push-right"),
    later(moving("fall", [ink("M3.5 6.5h2.75a4 4 0 0 1 3.3 1.75l.45.7M14.05 15.14l.4.61a4 4 0 0 0 3.3 1.75h2.75M17.5 14.75l3 2.75-3 2.75")], "translateX(1px)", "push-right"), 100),
  ]),
  symbol("VideoOff", ["video camera slash", "video", "off"], [
    { id: "camera", shapes: [rect(3.5, 6, 11.5, 12, "medium"), path("M15 10l5.5-3v10L15 14Z")] },
    moving("slash", slash, "scale(1.06)", "eyeoff-slash", "4.5px 4.5px"),
  ], sweep),
  symbol("CalendarPlus", ["event", "add"], [
    { id: "page", shapes: calendar },
    moving("plus", [groove("M12 12.75v4.5M9.75 15h4.5")], "rotate(90deg)", "turn", "12px 15px"),
  ], { type: "liquid", from: "top" }),
  symbol("CalendarX", ["event", "cancel"], [
    { id: "page", shapes: calendar },
    moving("cross", [groove("M10 13l4 4M14 13l-4 4")], "rotate(90deg)", "turn", "12px 15px"),
  ], { type: "liquid", from: "top" }),
  symbol("Timer", ["clock countdown", "timer", "remaining"], [
    { id: "face", shapes: [circle(12, 12, 8)] },
    moving("sector", [cut("M12 7.5V12h4.5A4.5 4.5 0 0 0 12 7.5Z")], "rotate(30deg)", "clock-turn"),
  ], { type: "bloom", cx: 12, cy: 12, r: 9 }),
  platedSymbol("History", ["clock counter clockwise", "history", "rewind"], [
    moving("rim", [ink("M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 8.9M4.5 5v3.9h3.9")], "rotate(-15deg)", "tilt"),
    moving("hands", [ink("M12 8v4l2.5 1.5")], "rotate(-30deg)", "clock-turn"),
  ]),
  symbol("Basketball", ["sport", "ball"], [
    moving("ball", [disc(), groove("M3.5 12h17M12 3.5v17M6 6a8.5 8.5 0 0 1 0 12M18 6a8.5 8.5 0 0 0 0 12")], "translateY(-1px)", "bounce", "12px 20.5px"),
  ], bloom),
  symbol("Confetti", ["party", "celebrate"], [
    moving("cone", [path("M3.75 19.4 7.6 8.9a.75.75 0 0 1 1.23-.27l6.54 6.54a.75.75 0 0 1-.27 1.23L4.6 20.25a.65.65 0 0 1-.85-.85Z"), groove("M6.25 13.5l4.25 4.25")], "rotate(-6deg)", "tilt", "5px 19px"),
    later(moving("burst", [ink("M13 11l4-4M12 7.25V4.5M16.75 12h2.75M18.5 4.5v.5M20 8.5h.5M15 3.75h.5")], "scale(1.15)", "pulse", "15px 9px"), 100),
  ], sweep),
  symbol("DiceFive", ["game", "chance"], [
    moving("cube", [tile()], "rotate(8deg)", "tilt"),
    later(moving("pips", [dot(8, 8), dot(16, 8), dot(12, 12), dot(8, 16), dot(16, 16)], "scale(1.1)", "pulse"), 120),
  ], bloom),
  symbol("GameController", ["game", "console"], [
    moving("case", [path("M8.25 7h7.5a4.25 4.25 0 0 1 4.2 3.65l.5 3.9a2.4 2.4 0 0 1-4.2 1.9L14.5 14.5h-5l-1.75 1.95a2.4 2.4 0 0 1-4.2-1.9l.5-3.9A4.25 4.25 0 0 1 8.25 7Z"), groove("M8.25 9.5v3M6.75 11h3"), dot(15.25, 10), dot(17, 11.75)], "rotate(-8deg)", "wiggle"),
  ], sweep),
  symbol("HeartBreak", ["broken", "love"], [
    moving("heart", [path(heart), groove("M12 7l-1.5 3.5 3 1.5-2 4")], "scale(.94)", "clapper", "12px 19px"),
  ]),
  symbol("PuzzlePiece", ["extension", "game"], [
    moving("piece", [path("M4 7.5A1.5 1.5 0 0 1 5.5 6h3a2.5 2.5 0 0 1 5 0h3A1.5 1.5 0 0 1 18 7.5v3a2.5 2.5 0 0 1 0 5v3a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5Z")], "rotate(8deg)", "tilt"),
  ], sweep),
  symbol("Ranking", ["podium", "score"], [
    moving("winner", [rect(9.5, 6.5, 5, 14, "small")], "scaleY(1.06)", "level", "12px 20.5px"),
    later(moving("sides", [rect(3.5, 11, 4.5, 9.5, "small"), rect(16, 13.5, 4.5, 7, "small")], "scaleY(1.06)", "level", "12px 20.5px"), 100),
  ], { type: "liquid", from: "bottom" }),
  symbol("SoccerBall", ["football", "sport"], [
    moving("ball", [disc(), groove("M12 8.5l3.3 2.4-1.25 3.85h-4.1L8.7 10.9ZM12 8.5V3.5M15.3 10.9l4.75-1.55M14.05 14.75 17 18.8M9.95 14.75 7 18.8M8.7 10.9 3.95 9.35")], "translateY(-1px)", "bounce", "12px 20.5px"),
  ], bloom),
  symbol("AlignBottom", ["layout", "bottom"], [
    { id: "rail", shapes: [ink("M3.5 20.5h17")] },
    moving("bars", [rect(6, 4.5, 4.5, 13, "small"), rect(13.5, 9.5, 4.5, 8, "small")], "translateY(1px)", "push-down"),
  ], sweep),
  symbol("AlignCenter", ["align center horizontal", "layout", "center"], [
    { id: "rail", shapes: [ink("M3.5 12H6M10.5 12h3M18 12h2.5")] },
    moving("bars", [rect(6, 4.5, 4.5, 15, "small"), rect(13.5, 7.5, 4.5, 9, "small")], "scaleY(.92)", "squash"),
  ], sweep),
  symbol("AlignMiddle", ["align center vertical", "layout", "center"], [
    { id: "rail", shapes: [ink("M12 3.5V6M12 10.5v3M12 18v2.5")] },
    moving("bars", [rect(4.5, 6, 15, 4.5, "small"), rect(7.5, 13.5, 9, 4.5, "small")], "scaleX(.92)", "squash"),
  ], sweep),
  symbol("AlignLeft", ["layout", "left"], [
    { id: "rail", shapes: [ink("M3.5 3.5v17")] },
    moving("bars", [rect(6.5, 6, 13, 4.5, "small"), rect(6.5, 13.5, 8, 4.5, "small")], "translateX(-1px)", "push-left"),
  ], sweep),
  symbol("AlignRight", ["layout", "right"], [
    { id: "rail", shapes: [ink("M20.5 3.5v17")] },
    moving("bars", [rect(4.5, 6, 13, 4.5, "small"), rect(9.5, 13.5, 8, 4.5, "small")], "translateX(1px)", "push-right"),
  ], sweep),
  symbol("AlignTop", ["layout", "top"], [
    { id: "rail", shapes: [ink("M3.5 3.5h17")] },
    moving("bars", [rect(6, 6.5, 4.5, 13, "small"), rect(13.5, 6.5, 4.5, 8, "small")], "translateY(-1px)", "push-up"),
  ], sweep),
];
