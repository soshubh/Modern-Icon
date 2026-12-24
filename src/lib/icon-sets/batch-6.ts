import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, line, disc, groove, ink, dot, cut, moving, later, symbol, platedSymbol, bloom, sweep } from "../icon-kit.ts";

const person = [circle(9.5, 8, 3), path("M3.5 19.2c0-3.1 2.7-5.45 6-5.45s6 2.35 6 5.45a.8.8 0 0 1-.8.8H4.3a.8.8 0 0 1-.8-.8Z")];
const page = "M5 6a2 2 0 0 1 2-2h6l6 6v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z";
const fold = "M13 4v4a2 2 0 0 0 2 2h4";
const folder = "M3.5 8a3 3 0 0 1 3-3H10l2.5 2.5h5a3 3 0 0 1 3 3V16a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3Z";
const sheet = { id: "page", shapes: [path(page), groove(fold)] };
const cover = { id: "cover", shapes: [path(folder)] };
const outlined = (shape: ReturnType<typeof rect>) => ({ ...shape, role: "knockLine" as const });
const smileyFace = (mouth: string, name: string, tags: string[]) => symbol(name, tags, [
  { id: "face", shapes: [disc(), groove(mouth)] },
  moving("eyes", [dot(9.5, 10), dot(14.5, 10)], "scaleY(.6)", "blink", "12px 10px"),
], bloom);
const turned = (points: [number, number][], deg: number, cx: number, cy: number) => {
  const a = (deg * Math.PI) / 180;
  return points.map(([x, y], i) => {
    const dx = (x - cx) * 1.22, dy = (y - cy) * 1.22;
    const px = +(cx + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(2);
    const py = +(cy + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(2);
    return `${i ? "L" : "M"}${px} ${py}`;
  }).join("");
};
const recycleArrow = (deg: number) =>
  turned([[5.76, 14.8], [10.08, 7.47]], deg, 12, 13) + turned([[7.73, 8.33], [10.08, 7.47], [10.51, 9.93]], deg, 12, 13);
const dashedRing = Array.from({ length: 8 }, (_, i) => {
  const at = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${+(12 + 8.5 * Math.cos(a)).toFixed(2)} ${+(12 + 8.5 * Math.sin(a)).toFixed(2)}`;
  };
  return `M${at(i * 45 + 8)}A8.5 8.5 0 0 1 ${at(i * 45 + 37)}`;
}).join("");

export const icons: IconDef[] = [
  platedSymbol("ArrowsMerge", ["combine", "join"], [
    { id: "branches", shapes: [ink("M6 20.5v-2.25a5 5 0 0 1 1.46-3.54L12 10.2l4.54 4.51A5 5 0 0 1 18 18.25v2.25")] },
    moving("arrow", [ink("M12 10.2V3.5M8.5 7 12 3.5 15.5 7")], "translateY(-1px)", "push-up"),
  ]),
  platedSymbol("ArrowsSplit", ["fork", "branch"], [
    { id: "trunk", shapes: [ink("M12 20.5V13")] },
    moving("left", [ink("M12 13 5 6M5 10.5V6h4.5")], "translate(-1px,-1px)", "push-up-left"),
    moving("right", [ink("M12 13l7-7M14.5 6H19v4.5")], "translate(1px,-1px)", "push-diag"),
  ]),
  platedSymbol("CaretDoubleDown", ["down", "skip"], [
    moving("trail", [ink("M5.5 5l6.5 6.5L18.5 5")], "translateY(1px)", "push-down"),
    later(moving("lead", [ink("M5.5 12.5 12 19l6.5-6.5")], "translateY(1.5px)", "push-down"), 80),
  ]),
  platedSymbol("CaretDoubleLeft", ["back", "skip"], [
    moving("trail", [ink("M19 5.5 12.5 12l6.5 6.5")], "translateX(-1px)", "push-left"),
    later(moving("lead", [ink("M11.5 5.5 5 12l6.5 6.5")], "translateX(-1.5px)", "push-left"), 80),
  ]),
  platedSymbol("CaretDoubleUp", ["up", "skip"], [
    moving("trail", [ink("M5.5 19 12 12.5l6.5 6.5")], "translateY(-1px)", "push-up"),
    later(moving("lead", [ink("M5.5 11.5 12 5l6.5 6.5")], "translateY(-1.5px)", "push-up"), 80),
  ]),
  platedSymbol("Recycle", ["reuse", "cycle"], [
    moving("arrows", [ink(recycleArrow(0) + recycleArrow(120) + recycleArrow(240))], "rotate(15deg)", "cycle", "12px 13px"),
  ]),
  symbol("HandGrabbing", ["grab", "hold"], [
    moving("fist", [path("M6.5 13v-2.75a1.25 1.25 0 0 1 2.5 0V12V8.25a1.25 1.25 0 0 1 2.5 0V12V7.75a1.25 1.25 0 0 1 2.5 0V12V8.25a1.25 1.25 0 0 1 2.5 0V12v-1.75a1.25 1.25 0 0 1 2.5 0V14a6 6 0 0 1-6 6h-1.5A5.5 5.5 0 0 1 6.5 14.5Z"), { ...groove("M9 9.5V12M11.5 9v3M14 9.5V12M16.5 11v1"), only: "filled" }], "scaleY(.92)", "squash", "12.75px 20px"),
  ]),
  symbol("HandPointing", ["tap", "finger"], [
    moving("hand", [path("M8.75 14.5V5a1.25 1.25 0 0 1 2.5 0v6.5V10.25a1.25 1.25 0 0 1 2.5 0v1.25V11a1.25 1.25 0 0 1 2.5 0v.5V11.75a1.25 1.25 0 0 1 2.5 0V14a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.8-2.4l-2.6-3.3a1.3 1.3 0 0 1 2-1.66Z"), { ...groove("M11.25 10.25v2.25M13.75 11v1.5M16.25 11.75v1"), only: "filled" }], "translateY(-1px)", "push-up"),
  ]),
  symbol("HandsClapping", ["applause", "celebrate"], [
    moving("palm", [path("M8.75 12V6a1.25 1.25 0 0 1 2.5 0v4.5V4.75a1.25 1.25 0 0 1 2.5 0v5.75V5.5a1.25 1.25 0 0 1 2.5 0v6V8a1.25 1.25 0 0 1 2.5 0v6a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.8-2.4l-2.6-3.3a1.3 1.3 0 0 1 2-1.66L8.75 14.5Z"), { ...groove("M11.25 6.25v4.25M13.75 5.5v5M16.25 8v3.5"), only: "filled" }], "rotate(-8deg)", "hand-palm", "12.5px 20px"),
    later(moving("burst", [ink("M4.5 5.5l1.5 1.5M3.5 10h2M6.5 3.5l.5 1.5")], "scale(1.1)", "burst", "5px 6px"), 120),
  ]),
  symbol("Person", ["human", "body"], [
    later(moving("head", [circle(12, 5.5, 2.25)], "translateY(-1px)", "bounce", "12px 7.75px"), 80),
    moving("body", [path("M9.5 10h5a2.5 2.5 0 0 1 2.5 2.5v3a1 1 0 0 1-1 1h-1.25v3a1 1 0 0 1-1 1h-3.5a1 1 0 0 1-1-1v-3H8a1 1 0 0 1-1-1v-3A2.5 2.5 0 0 1 9.5 10Z")], "scaleY(.95)", "squash", "12px 20.5px"),
  ], { type: "liquid", from: "bottom" }),
  symbol("Run", ["person simple run", "run", "sport"], [
    moving("runner", [circle(15.5, 5, 1.75), ink("M6 10.5 9.5 8h4l2.25 3.25 2.75.75M13.5 8l-2.25 5.5 3.25 2.25v4.75M11.25 13.5 9 17H5.5")], "translateX(1px)", "push-right"),
  ], bloom),
  symbol("Walk", ["person simple walk", "walk", "steps"], [
    moving("walker", [circle(13, 5, 1.75), ink("M8 13.5l1.5-4.25 3-.75 1.5 4 2.5 1.25M12.5 8.5l-1.75 7.25 2.75 4.75M10.75 15.75 8 20.5")], "translateX(1px)", "nod", "12px 20.5px"),
  ], bloom),
  smileyFace("M8.75 14a3.75 3.75 0 0 0 6.5 0", "Smiley", ["happy", "face"]),
  smileyFace("M9 15h6", "SmileyMeh", ["neutral", "face"]),
  smileyFace("M8.75 16.25a3.75 3.75 0 0 1 6.5 0", "SmileySad", ["sad", "face"]),
  symbol("UserCheck", ["profile", "approved"], [
    { id: "person", shapes: person },
    moving("tick", [ink("M15.5 9.5l1.75 1.75 3.25-3.5")], "scale(1.12)", "tick", "18px 9.5px"),
  ]),
  symbol("UserDashed", ["user circle dashed", "account", "placeholder"], [
    moving("rim", [ink(dashedRing)], "rotate(22.5deg)", "spin"),
    { id: "avatar", shapes: [circle(12, 10, 2.5), ink("M7.75 17.25a5 5 0 0 1 8.5 0")] },
  ]),
  symbol("UserList", ["members", "directory"], [
    { id: "person", shapes: person },
    moving("rows", [ink("M17 7.5h3.5M17 11.5h3.5M18 15.5h2.5")], "scaleX(.85)", "type", "20.5px 11.5px"),
  ]),
  symbol("UserMinus", ["remove", "member"], [
    { id: "person", shapes: person },
    moving("minus", [line(15.5, 9.5, 20.5, 9.5)], "scaleX(.85)", "type", "18px 9.5px"),
  ]),
  symbol("UserSwitch", ["switch", "account"], [
    { id: "person", shapes: person },
    moving("upper", [ink("M15.5 6.5h5l-1.75-1.75")], "translateX(1px)", "push-right"),
    moving("lower", [ink("M20.5 11h-5l1.75 1.75")], "translateX(-1px)", "push-left"),
  ]),
  symbol("Wheelchair", ["accessibility", "mobility"], [
    { id: "rider", shapes: [circle(9, 5, 1.75), ink("M9.5 8.5l.75 5h5l2 4.5h2M10 11h4.5")] },
    moving("wheel", [ink("M7.75 11.5a4.5 4.5 0 1 0 6 5.5")], "rotate(-15deg)", "wiggle", "9.5px 15.5px"),
  ], bloom),
  platedSymbol("BracketsCurly", ["code", "object"], [
    moving("left", [ink("M9 4.5H8a2 2 0 0 0-2 2v3A2.5 2.5 0 0 1 3.5 12 2.5 2.5 0 0 1 6 14.5v3a2 2 0 0 0 2 2h1")], "translateX(-1px)", "push-left"),
    moving("right", [ink("M15 4.5h1a2 2 0 0 1 2 2v3a2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0-2.5 2.5v3a2 2 0 0 1-2 2h-1")], "translateX(1px)", "push-right"),
  ]),
  symbol("GitBranch", ["source", "branch"], [
    { id: "trunk", shapes: [circle(7, 5.5, 2), circle(7, 18.5, 2), ink("M7 7.5v9")] },
    moving("branch", [circle(17, 5.5, 2), ink("M17 7.5v1a4 4 0 0 1-4 4h-2a4 4 0 0 0-4 4")], "translateX(1px)", "snap", "17px 5.5px"),
  ], bloom),
  symbol("GitCommit", ["source", "revision"], [
    { id: "line", shapes: [ink("M3.5 12h5M15.5 12h5")] },
    moving("node", [circle(12, 12, 3.5)], "scale(1.12)", "pulse"),
  ], bloom),
  symbol("GitDiff", ["source", "compare"], [
    moving("left", [circle(7, 18, 2), ink("M7 16V9a3 3 0 0 1 3-3h3.5M11.5 3.75 13.75 6 11.5 8.25")], "translateX(1px)", "push-right"),
    moving("right", [circle(17, 6, 2), ink("M17 8v7a3 3 0 0 1-3 3h-3.5M12.5 15.75 10.25 18l2.25 2.25")], "translateX(-1px)", "push-left"),
  ], bloom),
  symbol("GitFork", ["source", "fork"], [
    { id: "stem", shapes: [circle(12, 18.5, 2), ink("M12 11.5v5")] },
    moving("branches", [circle(7, 5.5, 2), circle(17, 5.5, 2), ink("M7 7.5v1a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-1")], "scaleX(1.06)", "snap", "12px 11.5px"),
  ], bloom),
  symbol("GitMerge", ["source", "merge"], [
    { id: "trunk", shapes: [circle(7, 5.5, 2), circle(7, 18.5, 2), ink("M7 7.5v9")] },
    moving("branch", [circle(17, 14, 2), ink("M7 7.5a6.5 6.5 0 0 0 6.5 6.5H15")], "translateX(-1px)", "push-left"),
  ], bloom),
  symbol("GitPullRequest", ["source", "review"], [
    { id: "trunk", shapes: [circle(6.5, 5.5, 2), circle(6.5, 18.5, 2), ink("M6.5 7.5v9")] },
    moving("request", [circle(17.5, 18.5, 2), ink("M17.5 16.5V10a3 3 0 0 0-3-3H11M13 4.5 10.5 7 13 9.5")], "translateX(-1px)", "push-left"),
  ], bloom),
  symbol("Detective", ["spy", "private"], [
    moving("hat", [path("M7.2 10.5l1.3-5.3a1 1 0 0 1 1.3-.7L12 5.3l2.2-.8a1 1 0 0 1 1.3.7l1.3 5.3Z"), ink("M3.5 10.5h17")], "translateY(-1px)", "nod", "12px 10.5px"),
    { id: "glasses", shapes: [circle(8, 16, 2.75), circle(16, 16, 2.75), ink("M10.75 16h2.5")] },
  ], sweep),
  platedSymbol("Fingerprint", ["biometric", "identity"], [
    moving("ridges", [ink("M5.5 17.5c-.65-1.6-1-3.4-1-5.5a7.5 7.5 0 0 1 12.75-5.35M19.3 10.25c.13.57.2 1.15.2 1.75 0 2.1-.25 4.1-.75 5.75M6.35 18.5c.6-1.75.9-4 .9-6.5a4.75 4.75 0 0 1 9.5 0c0 3.25-.35 6-1.1 8.25M9.5 16.5c.35-1.25.5-2.75.5-4.5a2 2 0 0 1 4 0c0 3.5-.5 6.25-1.5 8.5")], "scale(1.05)", "pulse"),
  ]),
  symbol("LockOpen", ["unlock", "access"], [
    moving("shackle", [ink("M8.5 10V8a3.5 3.5 0 0 1 6.75-1.3")], "translateY(-1px)", "unlock", "15.5px 10px"),
    { id: "body", shapes: [rect(5.5, 10, 13, 10, "medium"), circle(12, 15, 1.25, "knock")] },
  ], sweep),
  symbol("Password", ["login", "secret"], [
    { id: "field", shapes: [rect(3.5, 7, 17, 10, "medium")] },
    moving("dots", [dot(7.5, 12), dot(11, 12), dot(14.5, 12)], "scale(1.1)", "pulse", "11px 12px"),
    moving("caret", [groove("M17.5 10v4")], "scaleY(.5)", "blink", "17.5px 12px"),
  ], sweep),
  symbol("Siren", ["alert", "alarm"], [
    moving("dome", [path("M6.5 18.5V13a5.5 5.5 0 0 1 11 0v5.5Z"), groove("M9.5 13a2.5 2.5 0 0 1 2.5-2.5"), ink("M4.5 18.5h15")], "rotate(-4deg)", "wiggle", "12px 18.5px"),
    later(moving("rays", [ink("M12 3.5V5M5.5 6l1.1 1.1M18.5 6l-1.1 1.1")], "scale(1.1)", "pulse", "12px 13px"), 100),
  ], sweep),
  symbol("Certificate", ["diploma", "award"], [
    { id: "page", shapes: [rect(3.5, 4.5, 17, 12, "medium"), groove("M7 8.5h10M7 12h4")] },
    moving("seal", [circle(15.5, 13.5, 2.5, "knockLine"), ink("M14.25 16v4l1.25-1 1.25 1v-4")], "scale(1.1)", "pulse", "15.5px 13.5px"),
  ], sweep),
  symbol("Teacher", ["chalkboard teacher", "class", "lesson"], [
    { id: "board", shapes: [ink("M4.5 6v-.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H13")] },
    moving("teacher", [circle(7, 9.5, 2.25), path("M3.5 19.5c0-2.5 1.6-4.25 3.5-4.25s3.5 1.75 3.5 4.25a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1Z"), ink("M10 14.5l3.5-3")], "rotate(-4deg)", "tilt", "7px 20.5px"),
  ], bloom),
  symbol("Student", ["education", "graduate"], [
    { id: "student", shapes: [path("M9.56 9.36A3.25 3.25 0 1 0 14.44 9.36L12.85 10.1a2 2 0 0 1-1.7 0Z"), path("M5.5 20.2c0-2.7 2.9-4.45 6.5-4.45s6.5 1.75 6.5 4.45a.3.3 0 0 1-.3.3H5.8a.3.3 0 0 1-.3-.3Z")] },
    moving("cap", [path("M11.15 3.9a2 2 0 0 1 1.7 0l6.2 2.9a.25.25 0 0 1 0 .4l-6.2 2.9a2 2 0 0 1-1.7 0L4.95 7.2a.25.25 0 0 1 0-.4Z"), { ...groove("M4.95 7.2l6.2 2.9a2 2 0 0 0 1.7 0l6.2-2.9"), only: "filled" as const }], "translateY(-1px)", "bounce", "12px 10.2px"),
    later(moving("tassel", [ink("M18.25 7.6v3.4")], "rotate(10deg)", "ring", "18.25px 7.6px"), 120),
  ], bloom),
  symbol("FileAudio", ["music", "sound"], [
    sheet,
    moving("note", [circle(10.5, 16.5, 1.5, "knockLine"), groove("M12 16.5v-5l2.5 1")], "rotate(-8deg)", "wiggle", "11px 16.5px"),
  ]),
  symbol("FileCode", ["source", "code"], [
    sheet,
    moving("left", [groove("M10 12.5l-2 2 2 2")], "translateX(-1px)", "push-left"),
    moving("right", [groove("M14 12.5l2 2-2 2")], "translateX(1px)", "push-right"),
  ]),
  symbol("FileImage", ["picture", "photo"], [
    { ...sheet, shapes: [...sheet.shapes, dot(9, 12.5)] },
    moving("hills", [groove("M7.5 18l2.5-2.5 1.5 1.5 2.5-2.5 2.5 2.5")], "scaleY(.85)", "level", "12px 18px"),
  ]),
  symbol("FileLock", ["secure", "document"], [
    sheet,
    moving("lock", [outlined(rect(9.5, 15, 5, 3.75, "small")), groove("M10.5 15v-.75a1.5 1.5 0 0 1 3 0V15")], "translateY(-1px)", "nod", "12px 18.75px"),
  ]),
  symbol("FileSearch", ["file magnifying glass", "search", "document"], [
    sheet,
    moving("lens", [circle(11, 14.5, 2.25, "knockLine"), groove("M12.75 16.25l2 2")], "rotate(-10deg)", "wiggle", "11px 14.5px"),
  ]),
  symbol("FileMinus", ["remove", "document"], [
    sheet,
    moving("minus", [groove("M9.5 14.5h5")], "scaleX(.85)", "type", "12px 14.5px"),
  ]),
  symbol("FilePdf", ["pdf", "document"], [
    sheet,
    moving("letters", [groove("M7.5 18v-4.5h1.25a1.25 1.25 0 0 1 0 2.5H7.5M11 13.5V18h.75a2.25 2.25 0 0 0 0-4.5ZM15.25 18v-4.5h2M15.25 15.75h1.5")], "scale(1.05)", "pulse", "12px 15.75px"),
  ]),
  symbol("FileVideo", ["movie", "document"], [
    sheet,
    moving("play", [cut("M10.5 12.75v4.5a.5.5 0 0 0 .77.42l3.4-2.25a.5.5 0 0 0 0-.84l-3.4-2.25a.5.5 0 0 0-.77.42Z")], "translateX(1px)", "push-right"),
  ]),
  symbol("FileX", ["delete", "document"], [
    sheet,
    moving("cross", [groove("M10 13l4 4M14 13l-4 4")], "rotate(15deg)", "turn", "12px 15px"),
  ]),
  symbol("FolderLock", ["secure", "folder"], [
    cover,
    moving("lock", [outlined(rect(9.5, 13, 5, 3.75, "small")), groove("M10.5 13v-.75a1.5 1.5 0 0 1 3 0V13")], "translateY(-1px)", "nod", "12px 16.75px"),
  ]),
  symbol("FolderMinus", ["remove", "folder"], [
    cover,
    moving("minus", [groove("M9.5 13.25h5")], "scaleX(.85)", "type", "12px 13.25px"),
  ]),
  symbol("FolderUser", ["shared", "folder"], [
    cover,
    moving("user", [circle(12, 11.5, 1.75, "knockLine"), groove("M9 16.5a3 3 0 0 1 6 0")], "translateY(-1px)", "bounce", "12px 16.5px"),
  ]),
  symbol("Folders", ["directory", "files"], [
    moving("back", [ink("M7 4.5h2.5l2 2h6a3 3 0 0 1 3 3v6")], "translate(1px,-1px)", "push-diag"),
    moving("front", [path("M3.5 10a2.5 2.5 0 0 1 2.5-2.5h3l2 2h5.5a2.5 2.5 0 0 1 2.5 2.5v5.5a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5Z")], "translateY(1px)", "squash", "11.25px 20px"),
  ], sweep),
  symbol("FunnelX", ["clear", "filter"], [
    moving("funnel", [path("M4.6 4.5h11.3a.9.9 0 0 1 .7 1.48L12.5 11v5.5a1.25 1.25 0 0 1-1.25 1.25h-.5A1.25 1.25 0 0 1 9.5 16.5V11L3.9 5.98A.9.9 0 0 1 4.6 4.5Z")], "scaleX(.88)", "filter-funnel", "10.25px 4.5px"),
    later(moving("cross", [ink("M15.5 15.5l4 4M19.5 15.5l-4 4")], "rotate(15deg)", "turn", "17.5px 17.5px"), 100),
  ], { type: "liquid", from: "top" }),
  platedSymbol("ListNumbers", ["ordered", "list"], [
    { id: "digits", shapes: [ink("M4.5 5.5l1.5-1v5M4.5 14.75a1.5 1.5 0 0 1 3 .25c0 .75-.75 1.5-3 3.5h3")] },
    moving("rows", [ink("M11 7h9.5M11 16.5h9.5")], "scaleX(.85)", "type", "11px 12px"),
  ]),
  platedSymbol("ListPlus", ["add", "list"], [
    { id: "lines", shapes: [ink("M3.5 6.5h17M3.5 12h10M3.5 17.5h7")] },
    moving("plus", [ink("M14.5 17.5h6M17.5 14.5v6")], "rotate(15deg)", "turn", "17.5px 17.5px"),
  ]),
  symbol("Note", ["memo", "sticky"], [
    moving("sheet", [path("M5 6.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V14l-6.5 6.5H8a3 3 0 0 1-3-3Z"), groove("M12.5 20.5V16a2 2 0 0 1 2-2H19M8.5 8h7M8.5 11.5h4")], "rotate(-6deg)", "tilt", "12px 20px"),
  ], sweep),
  platedSymbol("Paragraph", ["text", "format"], [
    { id: "stems", shapes: [ink("M13 4.5v15M17 4.5v15")] },
    moving("bowl", [ink("M17.5 4.5H10a4 4 0 0 0 0 8h3")], "translateX(-1px)", "push-left"),
  ]),
];
