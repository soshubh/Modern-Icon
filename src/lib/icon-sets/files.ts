import type { IconDef } from "../icon-model.ts";
import { path, circle, rect, groove, ink, dot, moving, symbol, platedSymbol, sweep } from "../icon-kit.ts";

const page = "M5 6a2 2 0 0 1 2-2h6l6 6v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z";
const fold = "M13 4v4a2 2 0 0 0 2 2h4";
const folder = "M3.5 8a3 3 0 0 1 3-3H10l2.5 2.5h5a3 3 0 0 1 3 3V16a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3Z";

export const icons: IconDef[] = [
  symbol("FolderOpen", ["open folder", "directory", "browse"], [
    { id: "back", shapes: [
      { ...ink("M3.5 17.6V8a3 3 0 0 1 3-3H10l2.5 2.5h4a3 3 0 0 1 3 3V11"), only: "outline" },
      { ...path("M3.5 18V8a3 3 0 0 1 3-3H10l2.5 2.5h4a3 3 0 0 1 3 3V14H6Z"), only: "filled" },
    ] },
    moving("flap", [
      path("M8.75 11H19.5a1 1 0 0 1 .95 1.3l-1.85 5.8a2 2 0 0 1-1.9 1.4H4.75a1.25 1.25 0 0 1-1.1-1.85L7 12a2 2 0 0 1 1.75-1Z"),
      { ...groove("M4.85 13.25l1.4-2.5a2.5 2.5 0 0 1 2.2-1.25H20"), only: "filled" },
    ], "skewX(-6deg) scaleY(.94)", "folderopen-flap", "12px 19.5px"),
  ]),
  symbol("FolderPlus", ["new folder", "create", "directory"], [
    { id: "cover", shapes: [path(folder)] },
    moving("plus", [groove("M12 10.75v5M9.5 13.25h5")], "rotate(90deg)", "folderplus-plus", "12px 13.25px"),
  ]),
  symbol("FileText", ["document", "text", "note", "page"], [
    { id: "page", shapes: [path(page), groove(fold)] },
    moving("line1", [groove("M8.5 9H10.5")], "scaleX(1.2)", "filetext-line1", "8.5px 9px"),
    moving("line2", [groove("M8.5 13h7")], "scaleX(.85)", "filetext-line2", "8.5px 13px"),
    moving("line3", [groove("M8.5 16.5h4.5")], "scaleX(1.2)", "filetext-line3", "8.5px 16.5px"),
  ]),
  symbol("FilePlus", ["new file", "create", "add document"], [
    { id: "page", shapes: [path(page), groove(fold)] },
    moving("plus", [groove("M12 12.25v4.5M9.75 14.5h4.5")], "scale(1.15)", "fileplus-plus", "12px 14.5px"),
  ]),
  symbol("Zip", ["archive", "compress", "zip file"], [
    { id: "page", shapes: [path(page), groove(fold), groove("M8.5 6H10M9.5 8H11M8.5 10H10")] },
    moving("pull", [{ ...rect(8.5, 11.5, 2.5, 2, "small"), role: "knock" }, groove("M9.75 13.5v2.5")], "translate(0px,.75px)", "zip-pull", "9.75px 12px"),
  ]),
  symbol("Files", ["documents", "pages", "multiple", "stack"], [
    moving("back", [ink("M4.5 16V6.5A2.5 2.5 0 0 1 7 4h6.5")], "rotate(-4deg)", "files-back", "8px 20px"),
    moving("front", [
      path("M8 10a2 2 0 0 1 2-2h5l4.5 4.5v6a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2Z"),
      groove("M15 8v2.5a2 2 0 0 0 2 2h2.5"),
    ], "rotate(3deg)", "files-front", "13.75px 20.5px"),
  ]),
  symbol("CloudUpload", ["upload", "sync", "backup", "cloud storage"], [
    { id: "body", shapes: [path("M7.5 18.5a3.5 3.5 0 0 1-.5-6.97 5 5 0 0 1 9.6-1.4A4.25 4.25 0 0 1 16.25 18.5Z")] },
    moving("arrow", [groove("M12 16.25v-5M9.75 13.5 12 11.25l2.25 2.25")], "translate(0px,-1px)", "cloudupload-arrow", "12px 13.75px"),
  ]),
  symbol("HardDrive", ["disk", "storage", "drive", "hdd"], [
    { id: "case", shapes: [rect(4.5, 3.5, 15, 17, "medium"), groove("M12 6.25a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"), circle(12, 10.75, .9, "knock")] },
    moving("arm", [groove("M16.25 17.25 13.75 13")], "rotate(-10deg)", "harddrive-arm", "16.25px 17.25px"),
    moving("light", [dot(7.75, 17.25)], "scale(1.2)", "harddrive-light", "7.75px 17.25px"),
  ], sweep),
  platedSymbol("Paperclip", ["attachment", "attach", "clip"], [
    moving("clip", [ink("M18.36 11.58L11.58 18.36A4.2 4.2 0 0 1 5.64 12.42L13.70 4.36A3 3 0 0 1 17.94 8.61L10.73 15.82A1.2 1.2 0 0 1 9.03 14.12L14.97 8.18")],
      "rotate(-6deg)", "paperclip-clip", "15.8px 6.5px"),
  ]),
  symbol("Save", ["floppy", "disk", "store", "keep"], [
    { id: "disk", shapes: [path("M3.5 6.5a3 3 0 0 1 3-3h9.75l4.25 4.25v9.75a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3Z")] },
    moving("shutter", [groove("M8 3.5v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3")], "translate(.75px,0px)", "save-shutter", "12px 3.5px"),
    moving("label", [groove("M7.5 20.5v-4.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v4.5")], "scaleY(.85)", "save-label", "12px 20.5px"),
  ]),
];
