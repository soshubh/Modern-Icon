import type { IconDef } from "../icon-model.ts";
import {
  path, circle, rect, line, disc, cut, groove, ink, dot, moving, symbol, platedSymbol, polar, bloom, sweep,
} from "../icon-kit.ts";

// Ten outward scallops around a r 7.3 rim, like a price sticker.
const badge = (() => {
  let d = `M${polar(0, 7.3)}`;
  for (let i = 1; i <= 10; i++) d += `A2.6 2.6 0 0 1 ${polar(i * 36, 7.3)}`;
  return `${d}Z`;
})();

export const icons: IconDef[] = [
  symbol("Coins", ["money", "cash", "savings", "stack"], [
    moving("back", [ink("M17.09 9.09A6 6 0 1 1 9.08 17.08")], "translate(.5px,.5px)", "coins-back", "14.5px 14.5px"),
    moving("front", [circle(9.5, 9.5, 6), groove("M8.1 7.75 9.75 6.5v6")], "translate(-.5px,-.5px)", "coins-front", "9.5px 9.5px"),
  ], bloom),
  symbol("Banknote", ["cash", "bill", "money", "currency"], [
    moving("back", [ink("M5.5 4.75h13")], "translate(0px,.5px)", "banknote-back", "12px 4.75px"),
    moving("note", [rect(3.5, 7, 17, 11, "small"), circle(12, 12.5, 2.25, "knockLine"), dot(7, 12.5), dot(17, 12.5)],
      "rotate(3deg)", "banknote-note", "3.5px 18px"),
  ], sweep),
  symbol("Bank", ["finance", "institution", "building", "museum"], [
    moving("roof", [path("M4.5 8.5 11.3 4.4a1.3 1.3 0 0 1 1.4 0l6.8 4.1Z"), circle(12, 6.75, .9, "knock")],
      "translate(0px,-1px)", "bank-roof", "12px 8.5px"),
    moving("first", [line(7, 10.5, 7, 15.75)], "scaleY(1.08)", "bank-first", "7px 15.75px"),
    moving("second", [line(10.33, 10.5, 10.33, 15.75)], "scaleY(1.08)", "bank-second", "10.33px 15.75px"),
    moving("third", [line(13.67, 10.5, 13.67, 15.75)], "scaleY(1.08)", "bank-third", "13.67px 15.75px"),
    moving("fourth", [line(17, 10.5, 17, 15.75)], "scaleY(1.08)", "bank-fourth", "17px 15.75px"),
    { id: "base", shapes: [rect(4, 17.5, 16, 2.75, "small")] },
  ]),
  symbol("PiggyBank", ["savings", "piggy bank", "deposit", "budget"], [
    moving("pig", [
      path("M5 13A6.5 5.5 0 0 1 11.5 7.5H13A6.5 5.5 0 0 1 18.6 10.5H19.5A1 1 0 0 1 20.5 11.5V13.5A1 1 0 0 1 19.5 14.5H18.6Q17.9 16.3 16 17.4V19.5A.75 .75 0 0 1 15.25 20.25H13.75A.75 .75 0 0 1 13 19.5V18.4H10V19.5A.75 .75 0 0 1 9.25 20.25H7.75A.75 .75 0 0 1 7 19.5V17.2Q5 15.6 5 13Z"),
      path("M8.25 8.4 8 6.1a.6.6 0 0 1 .92-.55L10.9 7.6"),
      groove("M11 9.75h3"),
      circle(16.25, 11, .85, "knock"),
    ], "rotate(-4deg)", "piggybank-pig", "12px 20.25px"),
    { id: "coin", fx: true, origin: "12.5px 4.75px", click: "mi-piggybank-coin 720ms ease-in-out", shapes: [circle(12.5, 4.75, 1.6)] },
  ]),
  symbol("Dollar", ["currency", "usd", "price", "money"], [
    moving("coin", [disc(), groove("M14.5 9.4C14 8.4 13.1 7.9 12 7.9c-1.4 0-2.5.75-2.5 1.95S10.6 11.6 12 11.9s2.5.8 2.5 2.05-1.1 2.05-2.5 2.05c-1.1 0-2-.55-2.5-1.5M12 6.4v1.5M12 16v1.5")],
      "scaleX(.85)", "dollar-coin"),
  ], bloom),
  symbol("Percent", ["discount", "sale", "offer", "deal"], [
    { id: "badge", shapes: [path(badge)] },
    moving("slash", [groove("M14.75 9.25l-5.5 5.5")], "rotate(-20deg)", "percent-slash"),
    moving("upper", [circle(9.25, 9.25, 1.25, "knockLine")], "translate(-.5px,-.5px)", "percent-upper", "9.25px 9.25px"),
    moving("lower", [circle(14.75, 14.75, 1.25, "knockLine")], "translate(.5px,.5px)", "percent-lower", "14.75px 14.75px"),
  ], bloom),
  symbol("Calculator", ["math", "accounting", "sum", "budget"], [
    { id: "body", shapes: [rect(5.5, 3.5, 13, 17, "medium"), dot(12, 13), dot(9, 16.75), dot(15, 16.75)] },
    moving("display", [groove("M9 6.5h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1Z")], "scaleX(1.06)", "calculator-display", "16px 8px"),
    moving("first", [dot(9, 13)], "scale(.8)", "calculator-first", "9px 13px"),
    moving("second", [dot(15, 13)], "scale(.8)", "calculator-second", "15px 13px"),
    moving("third", [dot(12, 16.75)], "scale(.8)", "calculator-third", "12px 16.75px"),
  ]),
  platedSymbol("Exchange", ["swap", "transfer", "convert", "trade"], [
    moving("upper", [ink("M5 8.5h13.5M15 5l3.5 3.5L15 12")], "translate(1px,0px)", "exchange-upper"),
    moving("lower", [ink("M19 15.5H5.5M9 12l-3.5 3.5L9 19")], "translate(-1px,0px)", "exchange-lower"),
  ]),
  symbol("Vault", ["safe", "secure", "deposit", "locker"], [
    { id: "box", shapes: [rect(3.5, 4, 17, 15, "medium"), ink("M7 19v1.5M17 19v1.5")] },
    moving("dial", [circle(10.5, 11.5, 3.5, "knockLine"), groove("M10.5 8v7M7 11.5h7")], "rotate(-30deg)", "vault-dial", "10.5px 11.5px"),
    moving("handle", [groove("M16.5 9.75v3.5")], "rotate(20deg)", "vault-handle", "16.5px 11.5px"),
  ]),
  { ...symbol("QrCode", ["qr code", "scan", "pay", "barcode"], [
    moving("finders", [
      rect(3.75, 3.75, 6.5, 6.5, "small"), rect(13.75, 3.75, 6.5, 6.5, "small"), rect(3.75, 13.75, 6.5, 6.5, "small"),
      cut("M7 6.1a.9.9 0 1 1 0 1.8.9.9 0 1 1 0-1.8ZM17 6.1a.9.9 0 1 1 0 1.8.9.9 0 1 1 0-1.8ZM7 16.1a.9.9 0 1 1 0 1.8.9.9 0 1 1 0-1.8Z"),
    ], "scale(.96)", "qrcode-finders"),
    { id: "modules", shapes: [ink("M14.5 14.5h1.5M19.5 14.5v2M17 17h.01M14.5 19.5h2M19.5 19.5h.01")] },
    { id: "scan", fx: true, click: "mi-qrcode-scan 720ms ease-in-out", shapes: [line(3.5, 12, 20.5, 12)] },
  ], sweep), name: "QRCode" },
];
