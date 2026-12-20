type IconNotes = {
  scale: string;
  stroke: string;
  fill: string;
  motion: string;
};

export const notesFiles: Record<string, IconNotes> = {
  folderopen: {
    scale: "The slanted front flap separates an open folder from a closed one. The tab keeps the same position as the Folder icon.",
    stroke: "The back panel is an open line that stops where the flap begins, so no edges cross inside the flap.",
    fill: "The back and flap fill together. A cut along the top of the flap keeps the opening visible.",
    motion: "The front flap tips forward to show the folder opening wider, then settles back.",
  },
  folderplus: {
    scale: "The plus sits in the center of the body, below the tab, with clear space on every side.",
    stroke: "The plus uses the same stroke as the folder. Round caps keep its arms short and soft.",
    fill: "The folder becomes solid and the plus becomes a cutout.",
    motion: "The plus spins in from nothing and lands on the folder.",
  },
  filetext: {
    scale: "Three lines of different lengths read as text. The short top line stays clear of the folded corner.",
    stroke: "The lines start from the same left edge, like a paragraph.",
    fill: "The fold and all three lines become cutouts in the solid page.",
    motion: "The lines are written in one after another, from left to right.",
  },
  fileplus: {
    scale: "The plus sits below the fold, centered on the page.",
    stroke: "The plus arms are shorter than the page margins, so the plus never touches the edges.",
    fill: "The fold and plus become cutouts.",
    motion: "The plus rises from the page and settles into place.",
  },
  zip: {
    scale: "Short alternating teeth run down the left side and end at a small pull.",
    stroke: "The teeth are offset by half a step, so they read as a zipper instead of a list.",
    fill: "The teeth, pull, and fold all become cutouts in the solid page.",
    motion: "The zipper pull slides down the page and returns to its starting point.",
  },
  files: {
    scale: "A single corner line behind the front page suggests a stack without drawing a second full outline.",
    stroke: "The back line follows the same corner radius as the front page.",
    fill: "Only the front page fills. The back page remains a line.",
    motion: "The two pages fan apart and fall back into a neat stack.",
  },
  cloudupload: {
    scale: "The arrow sits inside the cloud, centered under the largest curve.",
    stroke: "The cloud uses the same outline as the Cloud icon. The arrowhead has a right angle.",
    fill: "The cloud becomes solid and the arrow becomes a cutout.",
    motion: "The arrow lifts up out of the cloud, then a new arrow rises from below.",
  },
  harddrive: {
    scale: "A top view shows the platter, the read arm, and a status light in the corner.",
    stroke: "The platter ring stays well inside the case. The arm crosses into the platter.",
    fill: "The platter, spindle, arm, and light become cutouts in the solid case.",
    motion: "The read arm sweeps across the platter while the status light blinks.",
  },
  paperclip: {
    scale: "The clip is set at 45 degrees with three nested loops, so its outline stays readable at small sizes.",
    stroke: "The clip is a single open line with round caps on both ends.",
    fill: "A rounded plate fills behind the clip, which becomes a cutout.",
    motion: "The clip swings from its top loop, as if it were clipping onto a page.",
  },
  save: {
    scale: "The clipped top right corner and the label slot together identify a floppy disk.",
    stroke: "The shutter and label both open into the outer edge of the disk.",
    fill: "The disk becomes solid. The shutter and label become cutouts.",
    motion: "The shutter slides aside and the label presses down, then both return.",
  },
};
