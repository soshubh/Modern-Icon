export const notesCommunication: Record<string, { scale: string; stroke: string; fill: string; motion: string }> = {
  inbox: {
    scale: "The tray notch sits low in the frame, leaving room for the arrow above it. At 16 pixels, check that the notch still reads as a dip.",
    stroke: "The notch and arrow share the frame weight. A heavier stroke shortens the gap between the arrow tip and the tray line.",
    fill: "The frame becomes solid while the tray line and arrow become cut-outs. Color pours in from the top like incoming mail.",
    motion: "The arrow drops into the tray, which gives slightly as it lands.",
  },
  reply: {
    scale: "The arrow head points left while the tail curls down to the right. The curl is what separates it from a plain back arrow.",
    stroke: "Round joins soften the arrow head. A heavier stroke tightens the curl but keeps its opening clear.",
    fill: "The arrow sits on a rounded plate and becomes a cut-out when the plate fills.",
    motion: "The arrow winds up, then flicks back toward the sender.",
  },
  atsign: {
    scale: "The inner ring sits on the center of the grid. The outer arc stops short at the lower right so the tail stays open.",
    stroke: "Both rings use the same weight. A heavier stroke narrows the space between them, so check it at the largest width.",
    fill: "The symbol sits on a rounded plate and becomes a cut-out when the plate fills.",
    motion: "The outer arc spins a full turn while the center tightens and pops back.",
  },
  messages: {
    scale: "The reply bubble overlaps the first one at the lower right. Each tail points to its own side, so the exchange reads at a glance.",
    stroke: "The first bubble stops where the reply begins, so no lines cross. A heavier stroke shortens the gap at the join.",
    fill: "Only the reply bubble fills. The first bubble stays an outline behind it.",
    motion: "The first bubble nudges, then the reply pops in from its tail.",
  },
  megaphone: {
    scale: "The horn flares to the right with three short sound lines beside it. The handle hangs under the rear grip.",
    stroke: "The sound lines use round caps so they read as soft pulses. A heavier stroke closes the gap between the horn and the lines first.",
    fill: "The horn becomes solid with a slot that separates the grip from the flare. The handle and sound lines stay strokes.",
    motion: "The horn recoils twice as the sound lines pulse out.",
  },
  userplus: {
    scale: "The person sits left of center to make room for the plus. Both share the same top line so the pair feels balanced.",
    stroke: "The plus uses the same weight as the head. Round caps keep its arms from looking sharper than the figure.",
    fill: "The head and shoulders fill. The plus stays a stroke beside them.",
    motion: "The person bobs while the plus spins in and pops into place.",
  },
  thumbsup: {
    scale: "The thumb rises from a wide palm, with a narrow cuff on the left. At 16 pixels, check the gap between the cuff and the hand.",
    stroke: "Rounded joints soften the knuckle and thumb tip. A heavier stroke narrows the gap beside the cuff.",
    fill: "The cuff and hand fill as two separate shapes.",
    motion: "The hand dips, then lifts and tilts back in approval.",
  },
  hand: {
    scale: "Four fingers step down from the middle finger, with the thumb angled out low on the left. The silhouette stays open and friendly.",
    stroke: "The lines between fingers share the outline weight. A heavier stroke rounds the fingertips into soft domes.",
    fill: "The hand becomes solid, and short slots keep the fingers separate.",
    motion: "The hand waves from the wrist and settles.",
  },
  contacts: {
    scale: "The book is centered on the grid, with three binder rings past its left edge. The person sits in the middle of the page.",
    stroke: "The rings, head and shoulders share the outline weight. A heavier stroke draws the head closer to the shoulders.",
    fill: "The book becomes solid and the person becomes a cut-out. The rings stay strokes.",
    motion: "The page turns over to show the next contact.",
  },
  screenshare: {
    scale: "The screen and stand match the monitor icon. The arrow sits in the middle of the display.",
    stroke: "The arrow uses the same weight as the frame. Round caps keep its head clear of the screen edge.",
    fill: "The screen becomes solid and the arrow becomes a cut-out. The stand stays a stroke.",
    motion: "The arrow pushes up and out of the screen, then a new one rises into place.",
  },
};
