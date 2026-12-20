import type { IconDef } from "../icon-model.ts";
import {
  path, circle, rect, line, groove, ink, moving, symbol, platedSymbol, sweep,
} from "../icon-kit.ts";

export const icons: IconDef[] = [
  symbol("Inbox", ["incoming", "tray", "received", "messages"], [
    moving("tray", [rect(3.5, 4, 17, 16, "medium"), groove("M3.5 13.5h4.25l1.5 2.25h5.5l1.5-2.25h4.25")], "translate(0px,.5px)", "inbox-tray", "12px 20px"),
    moving("item", [groove("M12 6.75v4.75M9.75 9.5 12 11.75l2.25-2.25")], "translate(0px,1px)", "inbox-item"),
  ], { type: "liquid", from: "top" }),
  platedSymbol("Reply", ["respond", "answer", "back", "arrow"], [
    moving("arrow", [ink("M9.5 7.5 5 12l4.5 4.5M5 12h8a6 6 0 0 1 6 6v.5")], "translate(-1px,0px)", "reply-arrow", "19px 18.5px"),
  ]),
  platedSymbol("AtSign", ["mention", "email", "address", "tag"], [
    moving("ring", [ink("M15.25 12v1.25a2.25 2.25 0 0 0 4.5 0V12a7.75 7.75 0 1 0-3 6.12")], "rotate(-20deg)", "atsign-ring"),
    moving("core", [circle(12, 12, 3.25, "stroke")], "scale(1.1)", "atsign-core"),
  ]),
  symbol("Messages", ["conversation", "chat", "thread", "dm"], [
    moving("first", [path("M15 9V6.75a3 3 0 0 0-3-3H6.5a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3V15L9 12.75", "stroke")], "translate(-.5px,-.5px)", "messages-first", "6.5px 15px"),
    moving("reply", [path("M12 9h5.5a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3v2.25L14.5 18H12a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3Z")], "scale(1.05)", "messages-reply", "17.5px 20px"),
  ], sweep),
  symbol("Megaphone", ["announce", "broadcast", "promote", "loud"], [
    moving("horn", [
      path("M3.5 10.5a2 2 0 0 1 2-2H8l6.2-3.6A1.2 1.2 0 0 1 16 5.95v12.1a1.2 1.2 0 0 1-1.8 1.05L8 15.5H5.5a2 2 0 0 1-2-2Z"),
      groove("M8 8.5v7"),
      path("M6.5 15.5l1 3.5", "stroke"),
    ], "rotate(-5deg)", "megaphone-horn", "6.5px 15.5px"),
    moving("sound", [line(18.5, 9.25, 20, 8.25), line(18.75, 12, 20.5, 12), line(18.5, 14.75, 20, 15.75)], "translate(.5px,0px)", "megaphone-sound", "18.5px 12px"),
  ], sweep),
  symbol("UserPlus", ["add user", "invite", "new member", "person"], [
    moving("person", [circle(9.5, 8, 3), path("M3.5 19.2c0-3.1 2.7-5.45 6-5.45s6 2.35 6 5.45a.8.8 0 0 1-.8.8H4.3a.8.8 0 0 1-.8-.8Z")], "translate(0px,-.5px)", "userplus-person", "9.5px 20px"),
    moving("plus", [line(18, 7, 18, 12), line(15.5, 9.5, 20.5, 9.5)], "rotate(90deg)", "userplus-plus", "18px 9.5px"),
  ]),
  symbol("ThumbsUp", ["like", "approve", "upvote", "agree"], [
    moving("thumb", [
      rect(3.5, 10, 2.75, 10, "small"),
      path("M7.5 10.5 11 4.75a1.6 1.6 0 0 1 2.9 1.2L13 9.5h5a2 2 0 0 1 1.95 2.45l-1.4 6.1A2.5 2.5 0 0 1 16.1 20H7.5Z"),
    ], "rotate(-8deg)", "thumbsup-thumb", "5px 20px"),
  ]),
  symbol("Hand", ["wave", "hello", "raise hand", "stop"], [
    moving("palm", [
      path("M8.75 12V6a1.25 1.25 0 0 1 2.5 0v4.5V4.75a1.25 1.25 0 0 1 2.5 0v5.75V5.5a1.25 1.25 0 0 1 2.5 0v6V8a1.25 1.25 0 0 1 2.5 0v6a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.8-2.4l-2.6-3.3a1.3 1.3 0 0 1 2-1.66L8.75 14.5Z"),
      { ...groove("M11.25 6.25v4.25M13.75 5.5v5M16.25 8v3.5"), only: "filled" },
    ], "rotate(-8deg)", "hand-palm", "12.5px 20px"),
  ]),
  symbol("Contacts", ["address book", "people", "directory", "phonebook"], [
    { id: "book", shapes: [rect(5.5, 3.5, 14, 17, "medium"), line(3.5, 8, 7, 8), line(3.5, 12, 7, 12), line(3.5, 16, 7, 16)] },
    moving("card", [circle(12.5, 10, 2.25, "knockLine"), groove("M9 16.5a3.5 3 0 0 1 7 0")], "scaleX(.85)", "contacts-card", "12.5px 12px"),
  ]),
  symbol("ScreenShare", ["present", "share screen", "cast", "meeting"], [
    { id: "display", shapes: [rect(3.5, 4.5, 17, 12, "medium"), ink("M12 16.5V20M8.5 20h7")] },
    moving("arrow", [groove("M12 13.5V8M9.5 10.5 12 8l2.5 2.5")], "translate(0px,-1px)", "screenshare-arrow"),
  ], sweep),
];
