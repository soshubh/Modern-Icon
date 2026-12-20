export const notesFinance: Record<string, { scale: string; stroke: string; fill: string; motion: string }> = {
  coins: {
    scale: "Two coins overlap on a diagonal. Only the visible edge of the back coin is drawn, with a clear gap around the front coin.",
    stroke: "The value mark sits on the coin center with room around it at every weight.",
    fill: "The front coin turns solid with its value mark cut out. The back coin stays a single edge line.",
    motion: "The front coin lifts and drops back onto the other with a clink, and the back coin jolts under the hit.",
  },
  banknote: {
    scale: "A wide note with a second edge peeking out behind it.",
    stroke: "The center ring and corner dots mark the printed face.",
    fill: "The ring and dots become cutouts in the solid note.",
    motion: "The top note flicks up twice, as if being counted.",
  },
  bank: {
    scale: "A low pediment, four columns and a wide base fill the frame.",
    stroke: "The columns stay as open lines between two solid blocks.",
    fill: "A round window is cut into the pediment.",
    motion: "The columns rise from the base in turn and the pediment settles on top.",
  },
  piggybank: {
    scale: "A round body with a short snout, ear and two legs.",
    stroke: "The slot sits on the back, clear of the eye.",
    fill: "The slot and eye become cutouts.",
    motion: "A coin drops into the slot and the pig bobs as it lands.",
  },
  dollar: {
    scale: "A dollar sign centered in a full coin.",
    stroke: "The sign keeps open ends so it reads at small sizes.",
    fill: "The sign is cut out of the solid coin.",
    motion: "The coin flips around once on its vertical axis.",
  },
  percent: {
    scale: "A scalloped sticker frames a centered percent sign.",
    stroke: "Round joins soften every scallop.",
    fill: "The slash and both rings become cutouts.",
    motion: "The rings tuck away while the slash spins half a turn, then pop back one after the other.",
  },
  calculator: {
    scale: "A tall body with a display and a small grid of keys.",
    stroke: "The display uses the same corner radius as the body.",
    fill: "The display and keys become cutouts.",
    motion: "Three keys press in sequence and the display refreshes with the result.",
  },
  exchange: {
    scale: "Two opposing arrows share the same length and spacing.",
    stroke: "The arrowheads match the arrow weight.",
    fill: "Both arrows are cut out of the rounded plate.",
    motion: "Each arrow slides out in its direction and returns from the other side.",
  },
  vault: {
    scale: "A wide door with a dial and a short handle, standing on two feet.",
    stroke: "The dial spokes reach the rim like a wheel.",
    fill: "The dial and handle become cutouts.",
    motion: "The dial spins to the combination and the handle turns to unlock.",
  },
  qrcode: {
    scale: "Three finder squares and a few modules fill the grid.",
    stroke: "Each finder holds a solid center dot.",
    fill: "The finders become solid with cutout centers.",
    motion: "A scan line passes down the code and the finders pulse once it is read.",
  },
};
