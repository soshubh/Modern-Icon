export const notesStatus: Record<string, { scale: string; stroke: string; fill: string; motion: string }> = {
  ban: {
    scale: "The bar runs corner to corner and meets the ring on both sides.",
    stroke: "The bar and ring share one weight, so the sign reads as a single mark.",
    fill: "The disc becomes a thick ring, with two half moons cut out on either side of the bar.",
    motion: "The bar swings back and slams down across the ring, which gives a little under the hit.",
  },
  hourglass: {
    scale: "The flat caps overhang the glass slightly, which separates it from a plain X shape.",
    stroke: "Round joins soften the neck. A heavier stroke closes the neck first.",
    fill: "The glass fills solid and the sand mound becomes a cutout in the lower bulb.",
    motion: "The glass turns over, the sand drains through the neck in a thin stream and piles up again.",
  },
  loader: {
    scale: "Eight short dashes sit on a ring with an open center.",
    stroke: "Round caps keep each dash even. The open center keeps them apart at heavier weights.",
    fill: "A solid disc appears and the dashes shrink into cutouts.",
    motion: "The dashes tick forward by exactly one position, so the end matches the start.",
  },
  wifioff: {
    scale: "The arcs and dot match the Wi-Fi icon. The slash runs corner to corner across them.",
    stroke: "The slash keeps the same weight as the arcs, so neither one dominates.",
    fill: "Only the source dot fills. The arcs and slash stay as lines.",
    motion: "Both waves flicker and drop out, then the slash strikes through and the waves return.",
  },
  signal: {
    scale: "Four bars rise from a shared baseline in even steps.",
    stroke: "The narrow bars leave clear gaps between them at every weight.",
    fill: "Each bar fills solid while the gaps stay open.",
    motion: "The bars drop, then come back one after another from the weakest to the strongest.",
  },
  bug: {
    scale: "A round head and short antennae sit above an oval body with three legs on each side.",
    stroke: "The gap between the head and the body stays open at the default weight.",
    fill: "The body and head fill. The seam down the back becomes a cutout.",
    motion: "The body bobs forward while the legs swing in two alternating groups.",
  },
  shieldalert: {
    scale: "The exclamation mark sits slightly above center to give the shield's point room.",
    stroke: "The shield matches the Shield icon so the two read as a pair.",
    fill: "The line and dot become cutouts.",
    motion: "The mark stamps down into the shield, the shield braces, then the dot pops in.",
  },
  zap: {
    scale: "The bolt is offset at its middle so both halves read as separate strokes.",
    stroke: "Round joins soften the two sharp tips without losing the zigzag.",
    fill: "The bolt fills from the top, in the direction it strikes.",
    motion: "The bolt drops in with a burst of sparks and flickers once like a real flash.",
  },
  belloff: {
    scale: "The bell matches the Bell icon. The slash runs corner to corner across it.",
    stroke: "The clapper stays separate from the rim at every weight.",
    fill: "One gap is cut beside the slash, separating it from the solid bell so it reads as a single line.",
    motion: "The bell starts to ring but stops almost at once, then the slash clamps down.",
  },
  flag: {
    scale: "The cloth hangs from the top of the pole, which runs past it to the baseline.",
    stroke: "The top and bottom edges follow the same wave, so the cloth keeps an even height.",
    fill: "The cloth fills from the pole outward while the pole stays a line.",
    motion: "The cloth flaps from the pole and the wave settles over a few beats.",
  },
};
