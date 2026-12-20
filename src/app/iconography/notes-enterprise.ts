export const notesEnterprise: Record<string, { scale: string; stroke: string; fill: string; motion: string }> = {
  building: {
    scale: "Three rows of paired windows sit above an arched door. At 16 pixels, the window pairs are what separate the tower from a plain card.",
    stroke: "The tower keeps soft corners at every weight. A heavier stroke draws the windows closer to the walls, so the gaps stay wide.",
    fill: "The tower turns solid and the windows and door become openings.",
    motion: "The windows light up floor by floor, from the ground to the top.",
  },
  users: {
    scale: "The front person matches the single User icon. The second person is only a head and shoulder line, so the pair stays light at small sizes.",
    stroke: "The partner is drawn as open strokes that stop short of the front figure. A heavier stroke keeps that gap visible.",
    fill: "The front person fills in. The person behind stays a line so the two never merge into one shape.",
    motion: "The second person steps in beside the first, who makes room.",
  },
  kanban: {
    scale: "Three columns of cards sit at the top of the board. Leave the lower space empty so the columns read at a glance.",
    stroke: "The cards are solid blocks, so only the board outline changes with the stroke.",
    fill: "The board fills in and the cards become openings.",
    motion: "A card lifts out of the first column and drops into the next one.",
  },
  dashboard: {
    scale: "Four tiles of two heights interlock. The tall and short tiles swap sides so it reads as a layout, not a plain grid.",
    stroke: "Keep the gaps between tiles even. A heavier stroke narrows them, so check that they stay open.",
    fill: "Each tile fills on its own, and the gaps between them stay clear.",
    motion: "The tiles pop in one after another around the layout.",
  },
  sidebar: {
    scale: "The divider sits about a third of the way in. The chevron in the main area hints at the direction the panel opens.",
    stroke: "The divider runs the full height of the frame and joins the top and bottom edges.",
    fill: "The frame fills in. The divider and chevron become cut lines.",
    motion: "The panel closes, then slides open while the chevron points the way.",
  },
  table: {
    scale: "A header row and a narrow first column make the grid read as a table, not a calendar.",
    stroke: "Every rule line meets the frame. A heavier stroke makes the cells smaller but keeps them even.",
    fill: "The frame fills in and every rule becomes a cut line.",
    motion: "The rows draw in from the left, one after the other.",
  },
  workflow: {
    scale: "Two nodes sit on opposite corners with one bent connector between them. Keep the bend rounded so it reads as a path.",
    stroke: "The connector is an open line that touches the edge of each node.",
    fill: "Both nodes fill in. The connector stays a line.",
    motion: "The first node fires, a signal travels along the connector, and the second node responds.",
  },
  hierarchy: {
    scale: "One parent box sits above two children, joined by a branching line. The wider parent sets the top of the tree.",
    stroke: "The branches use rounded corners where they turn down to the children.",
    fill: "All three boxes fill in. The branches stay lines.",
    motion: "The parent nudges, and the two children drop into place one after the other.",
  },
  presentation: {
    scale: "A wide board on a short stand holds three bars. The tallest bar sits in the middle so the chart reads at small sizes.",
    stroke: "The stand legs splay out from one point. A heavier stroke keeps the bars clear of the board edge.",
    fill: "The board fills in and the bars become cut lines.",
    motion: "The bars rise from the baseline one after another.",
  },
  layers: {
    scale: "A solid top sheet sits over two open layers. Keep equal spacing between all three.",
    stroke: "The lower layers are open strokes that follow the shape of the top sheet.",
    fill: "Only the top sheet fills. The layers below stay as lines.",
    motion: "The layers press together, then separate and settle back into a stack.",
  },
};
