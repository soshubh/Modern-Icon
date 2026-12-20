export const notesDataviz: Record<string, { scale: string; stroke: string; fill: string; motion: string }> = {
  linechart: {
    scale: "Three rising segments sit inside the rounded frame with room on every side.",
    stroke: "Round joins soften each turn of the line so it stays readable at small sizes.",
    fill: "The frame turns solid and the line becomes a cutout.",
    motion: "The line draws up from the lower left corner and settles.",
  },
  piechart: {
    scale: "One quarter sits slightly apart from the rest of the pie.",
    stroke: "The gap between the slice and the pie stays open as the stroke gets heavier.",
    fill: "Both pieces turn solid with a thin cut between them.",
    motion: "The slice pops away from the center and drops back into place.",
  },
  donutchart: {
    scale: "A thick ring is split into two segments with parallel gaps.",
    stroke: "The hole stays wide enough to read as a ring at small sizes.",
    fill: "Both segments turn solid and the gaps stay open.",
    motion: "The small segment swings around the ring and locks into its slot.",
  },
  areachart: {
    scale: "A rounded corner joins the two axes under a stepped area.",
    stroke: "The axes stay as open lines while the area is a closed shape.",
    fill: "The area turns solid and the axes stay as lines.",
    motion: "The area rises from the baseline and settles.",
  },
  scatterchart: {
    scale: "Four small points are spread across the same axes as the area chart.",
    stroke: "Each point keeps a visible center until the stroke gets very heavy.",
    fill: "The points turn into solid dots.",
    motion: "The points drop in one after another and settle into place.",
  },
  trendup: {
    scale: "A zigzag line ends in an arrowhead at the upper right.",
    stroke: "The arrowhead uses the same open corner as the other arrows.",
    fill: "A rounded plate appears and the line cuts through it.",
    motion: "The arrow pulls back and then climbs up to the right.",
  },
  trenddown: {
    scale: "A zigzag line ends in an arrowhead at the lower right.",
    stroke: "The arrowhead uses the same open corner as the other arrows.",
    fill: "A rounded plate appears and the line cuts through it.",
    motion: "The arrow lifts slightly and then drops down to the right.",
  },
  gauge: {
    scale: "A dial with a flat base holds a needle pointing up and to the right.",
    stroke: "The needle stays short so it never touches the rim.",
    fill: "The dial turns solid and the needle becomes a cutout.",
    motion: "The needle sweeps back to the low end and swings up to its reading.",
  },
  activity: {
    scale: "A single pulse line spans the full width of the grid.",
    stroke: "Sharp peaks keep the heartbeat shape clear at small sizes.",
    fill: "A rounded plate appears and the pulse cuts through it.",
    motion: "The line goes flat and then beats as the pulse moves across.",
  },
  target: {
    scale: "An arrow rests in the center of two rings.",
    stroke: "The fletching sits outside the rings so it stays clear.",
    fill: "The rings turn solid and the arrow and inner ring become cutouts.",
    motion: "The arrow flies in and the rings give a little on impact.",
  },
};
