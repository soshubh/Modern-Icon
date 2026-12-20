import type { IconDef, Shape } from "../icon-model.ts";
import { path, circle, rect, tile, groove, ink, moving, symbol, bloom, sweep } from "../icon-kit.ts";

const pane = (x: number, y: number, width: number, height: number): Shape => ({
  tag: "rect", attrs: { x, y, width, height, rx: .6 }, role: "knock",
});

export const icons: IconDef[] = [
  symbol("Building", ["office", "company", "organization", "workplace"], [
    { id: "tower", shapes: [rect(5, 3.5, 14, 17, "medium"), groove("M10.5 20.5V18a1.5 1.5 0 0 1 3 0v2.5")] },
    moving("low", [pane(8.25, 13.5, 2.5, 2), pane(13.25, 13.5, 2.5, 2)], "scale(1.12)", "building-low", "12px 14.5px"),
    moving("mid", [pane(8.25, 10, 2.5, 2), pane(13.25, 10, 2.5, 2)], "scale(1.12)", "building-mid", "12px 11px"),
    moving("top", [pane(8.25, 6.5, 2.5, 2), pane(13.25, 6.5, 2.5, 2)], "scale(1.12)", "building-top", "12px 7.5px"),
  ]),
  symbol("Users", ["team", "group", "members", "people"], [
    moving("second", [ink("M15.25 4.6a3 3 0 0 1 0 5.8M17.25 14.1c1.9.65 3.25 2.4 3.25 4.6v.3")], "translate(.75px,0px)", "users-second", "17px 12px"),
    moving("first", [circle(9.5, 7.5, 3), path("M3.5 19.2c0-3.1 2.7-5.45 6-5.45s6 2.35 6 5.45a.8.8 0 0 1-.8.8H4.3a.8.8 0 0 1-.8-.8Z")], "translate(-.5px,0px)", "users-first", "9.5px 20px"),
  ]),
  symbol("Kanban", ["board", "tasks", "columns", "project"], [
    { id: "board", shapes: [tile(), pane(6.375, 6.5, 2.75, 4.25), pane(10.625, 6.5, 2.75, 4.25), pane(14.875, 6.5, 2.75, 4.25), pane(14.875, 12.25, 2.75, 4.25)] },
    moving("card", [pane(6.375, 12.25, 2.75, 4.25)], "translate(.75px,-.5px)", "kanban-card", "7.75px 14.4px"),
  ], sweep),
  symbol("Dashboard", ["layout", "overview", "widgets", "admin"], [
    moving("a", [rect(4, 4, 7, 9, "small")], "scale(.94)", "dashboard-a", "7.5px 8.5px"),
    moving("b", [rect(13, 4, 7, 5, "small")], "scale(.94)", "dashboard-b", "16.5px 6.5px"),
    moving("c", [rect(13, 11, 7, 9, "small")], "scale(.94)", "dashboard-c", "16.5px 15.5px"),
    moving("d", [rect(4, 15, 7, 5, "small")], "scale(.94)", "dashboard-d", "7.5px 17.5px"),
  ]),
  symbol("Sidebar", ["panel", "navigation", "drawer", "layout"], [
    { id: "frame", shapes: [rect(3.5, 4.5, 17, 15, "medium")] },
    moving("edge", [groove("M9.5 4.5v15")], "translate(1px,0px)", "sidebar-edge", "9.5px 12px"),
    moving("chevron", [groove("M13.5 10l2 2-2 2")], "translate(1px,0px)", "sidebar-chevron", "14.5px 12px"),
  ], sweep),
  symbol("Table", ["grid", "spreadsheet", "rows", "data"], [
    { id: "frame", shapes: [rect(3.5, 4, 17, 16, "medium"), groove("M3.5 9h17M9.5 9v11")] },
    moving("first", [groove("M3.5 12.75h17")], "scaleX(.85)", "table-first", "3.5px 12.75px"),
    moving("second", [groove("M3.5 16.5h17")], "scaleX(.7)", "table-second", "3.5px 16.5px"),
  ]),
  symbol("Workflow", ["automation", "process", "pipeline", "flow"], [
    moving("source", [rect(3.5, 3.5, 7, 7, "small")], "scale(.92)", "workflow-source", "7px 7px"),
    { id: "link", shapes: [ink("M7 10.5V14a3 3 0 0 0 3 3h3.5")] },
    { id: "signal", fx: true, origin: "7px 11.5px", click: "mi-workflow-signal 720ms ease-in-out", shapes: [circle(7, 11.5, .9, "stroke")] },
    moving("target", [rect(13.5, 13.5, 7, 7, "small")], "scale(1.06)", "workflow-target", "17px 17px"),
  ]),
  symbol("Hierarchy", ["org chart", "tree", "structure", "reports"], [
    moving("parent", [rect(8.5, 3.5, 7, 5.5, "small")], "translate(0px,-.75px)", "hierarchy-parent", "12px 9px"),
    { id: "branches", shapes: [ink("M12 9v3M6.5 15v-1.5A1.5 1.5 0 0 1 8 12h8a1.5 1.5 0 0 1 1.5 1.5V15")] },
    moving("left", [rect(3.5, 15, 6, 5.5, "small")], "translate(0px,.75px)", "hierarchy-left", "6.5px 15px"),
    moving("right", [rect(14.5, 15, 6, 5.5, "small")], "translate(0px,.75px)", "hierarchy-right", "17.5px 15px"),
  ]),
  symbol("Presentation", ["slides", "pitch", "meeting", "board"], [
    { id: "board", shapes: [rect(3.5, 4, 17, 11.5, "medium"), ink("M12 15.5v2M8 20.5l4-3 4 3")] },
    moving("low", [groove("M8 12.25v-1.5")], "scaleY(1.3)", "presentation-low", "8px 12.25px"),
    moving("mid", [groove("M12 12.25v-5")], "scaleY(.85)", "presentation-mid", "12px 12.25px"),
    moving("high", [groove("M16 12.25v-3")], "scaleY(1.2)", "presentation-high", "16px 12.25px"),
  ], { type: "liquid", from: "top" }),
  symbol("Layers", ["stack", "levels", "arrange", "depth"], [
    moving("top", [path("M11.1 4.45Q12 4 12.9 4.45L19.2 7.6Q20.2 8.1 19.2 8.6L12.9 11.75Q12 12.2 11.1 11.75L4.8 8.6Q3.8 8.1 4.8 7.6Z")], "translate(0px,-1px)", "layers-top", "12px 8px"),
    moving("middle", [ink("M4.25 12.25 11.1 15.7Q12 16.15 12.9 15.7L19.75 12.25")], "translate(0px,-.25px)", "layers-middle", "12px 14px"),
    moving("bottom", [ink("M4.25 16 11.1 19.45Q12 19.9 12.9 19.45L19.75 16")], "translate(0px,.5px)", "layers-bottom", "12px 18px"),
  ], bloom),
];
