# Icon style

How Modern Icon icons are drawn and animated. The rules come from the original 203 icons (everything outside `src/lib/icon-sets/batch-*.ts`). New icons should be indistinguishable from them.

Check a set with `npm run test:style` (all icons) or `node scripts/check-style.mjs --set <name>`, and review it with `node scripts/preview-set.mjs <name>`.

## Grid and size

- 24-unit canvas, default stroke 1.25, round caps and joins.
- Live area 3.5–20.5. Most icons are 16 × 16; the range is 14–17. Keep 2 units of margin at every stroke width (`preview-set` measures this).
- Centre the artwork optically on 12, 12. Weight that sits low, like Wifi's source dot, may shift up to 2 units.

## Shapes

Build from `src/lib/icon-kit.ts`. Do not hand-write what a helper already draws.

| Need | Use |
|---|---|
| Round badge | `disc()` (r 8.5) |
| Square badge or frame | `tile()` (17 × 17, radius 5) |
| Card, screen, page | `rect(…, "medium")` (radius 3) |
| Small block, key, bar | `rect(…, "small")` (radius 1.75) |
| Tiny round detail | `dot(x, y)` |
| Wheel | `wheel(x)` |

- Corner radii: 3 for containers, 1.75 for small parts, 5 for tiles. Joints and tips use 1, 1.5 or 2. Prefer arcs (`a3 3 0 0 1 3 3`) for rounded corners.
- Leave line ends and the vertices of arrows and chevrons sharp. Round joins soften them; don't round them again with a curve.
- One silhouette per icon. Detail is carried by cut-outs, not by extra outlines.

## Roles: how outline and filled differ

| Role | Outline | Filled |
|---|---|---|
| `fill` (default) | stroked | solid, receives the active fill |
| `stroke` / `ink` | stroke | stroke |
| `groove` (knockLine) | stroke | cut out of the solid |
| `cut` / `dot` (knock) | solid dot | cut out of the solid |
| `plate` | hidden | solid backing |

- Put inner detail (ticks, bars, eyes, text lines) on `groove`, so the filled icon reads as one solid shape with cut-outs.
- Shapes that exist only for one variant use `only: "outline"` or `only: "filled"` (see Refresh, Truck).

## Containers and plates

- If the concept has a natural body (page, bubble, phone, shield, box), draw the body as a `fill` shape and groove the detail into it. Status and action symbols sit in a `disc()` (Plus, Minus, Info, Check). List-like and line-like icons sit in a `tile()` (Menu, Sort).
- Use `platedSymbol` only for open strokes with no body: arrows, chevrons, connectors (Link, Code, Login, Logout, ExternalLink) and brand marks. About 1 in 8 original icons is plated. Lists, text formatting, editors and charts are not.

## Families

A variant reuses its base drawing and adds a modifier.

- BellOff uses Bell's exact path and adds a slash. ShieldAlert uses Shield's path with a groove mark. WifiOff keeps Wifi's arcs.
- Slash variants draw `line(4.5, 4.5, 19.5, 19.5)` and, in filled, a matching groove so the slash cuts the body.
- Plus, minus, check and x modifiers are grooved into the middle of a body (FolderPlus, FilePlus). On a figure with no room inside, the person shifts left and the modifier is stroked at the top right (UserPlus).
- Shared bodies are defined once as constants (see `bell`, `shield`, `glass` in `status.ts`, `screen` and `speaker` in `icons.ts`).

## Active fill

Choose the fill from how the shape would fill with liquid.

| Fill | Use for | Examples |
|---|---|---|
| default liquid (from bottom) | upright bodies | Lock, User, Mail, Folder, Home |
| `{ type: "liquid", from: "top" }` | things hanging or pouring down | Bookmark, Calendar, Filter, Receipt, Download, Hourglass, Zap |
| `bloom` | round or radial shapes, disc badges | Plus, Clock, Globe, Pin, Sun, Settings |
| `sweep` | wide or directional shapes, tiles | Send, Play, Menu, Video, Credit Card, Flag |

Set `cx`, `cy` and `r` on a bloom when the shape's centre is not 12, 12 (Search, Pin, Camera).

## Motion

Every icon has its own click sequence that acts out the concept. This is the most visible difference between a hand-made icon and a generated one.

- Each moving part gets keyframes named `mi-<slug>-<part>` in `src/components/motion.css` (or the set's `.css`). Never reuse a generic settle such as `mi-accent-*`.
- `moving(id, shapes, hover, animation, origin)` sets the hover pose and the 720 ms click. Hover is a small preview of the click: 1–1.5 px travel, 5–15° rotation, or 0.85–1.2 scale.
- Set `origin` to the physical pivot: a hinge, a base, a handle. Lids open from their hinge, bars grow from their baseline, hands turn from the centre.
- The click tells a short story, then settles:
  - Menu's top and bottom bars cross into an X while the middle shrinks away.
  - Chart bars drop to 15% and grow back one after another.
  - Ban's bar swings, overshoots and settles. Flag's cloth ripples.
  - Arrows wind up backwards, travel forwards, then return.
  - Hourglass turns over.
- Stagger related parts by delaying their peaks 8–12% apart (Signal, Chart, Chat dots).
- Use `var(--mi-travel, 1)` for horizontal travel so it mirrors in right-to-left layouts (ArrowLeft, Link).
- Effect-only parts (`fx: true`) appear during the click only: Heart's burst, Cloud's rain, Zap's flash.
- Root animations shared across icons (`mi-squash`, `mi-nod`, `mi-wiggle`, `mi-pulse`, `mi-shutter`) are fine for the whole icon when the parts have nothing to act out.

## Brand marks

- Use the brand's official path, unedited, through the `logo()` helper in a plate (see Discord, GitHub). Do not redraw logos by hand.
- Add every brand to `THIRD-PARTY-MARKS.md` before shipping it. `test:style` fails otherwise.
- Check the brand's guidelines. Some owners (Microsoft, for example) don't allow redistributing their marks in icon sets.

## Review checklist

1. `node scripts/check-style.mjs --set <name>` passes.
2. `node scripts/preview-set.mjs <name>` reports no problems.
3. Compare each new icon next to its nearest original (same family or category) at 24 and 48 px, outline and filled.
4. Click each icon. The motion should be specific to the concept and distinct from its neighbours.
5. Check that active fill enters from the direction listed above and drains in reverse.
