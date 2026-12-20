type IconNotes = {
  scale: string;
  stroke: string;
  fill: string;
  motion: string;
};

export const notesForms: Record<string, IconNotes> = {
  checkbox: {
    scale: "The rounded square fills the grid like the other tiles. Keep the tick clear of the corners so it still reads at 16 pixels.",
    stroke: "A heavier stroke thickens the box and the tick together. Round caps keep the tick ends soft.",
    fill: "The box turns solid and the tick becomes a transparent cut through it.",
    motion: "The box is pressed in and the tick pops back into place.",
  },
  radiobutton: {
    scale: "Look at the gap between the ring and the inner dot. That gap is what separates a radio button from a plain disc.",
    stroke: "Only the ring carries the stroke. The dot stays the same size at every weight.",
    fill: "The disc turns solid and the selected dot becomes a round hole.",
    motion: "The ring gives a little while the selected dot grows back in.",
  },
  toggle: {
    scale: "The track is a full pill with the knob resting on the right. Keep a small gap between the knob and the track edge.",
    stroke: "The stroke outlines the track only. The knob is a solid circle in the outline version.",
    fill: "The track turns solid and the knob becomes a round hole in it.",
    motion: "The knob slides across to off and springs back to on.",
  },
  sliders: {
    scale: "Three tracks with knobs at different positions. The offset knobs are what make it read as controls rather than a list.",
    stroke: "Tracks and knobs share one weight. Heavier strokes bring the rows closer, so check the spacing at 2.5.",
    fill: "A rounded plate appears behind and the tracks and knobs are cut out of it at a smaller size.",
    motion: "Each knob glides to a new value and settles back, one after another.",
  },
  textfield: {
    scale: "A wide rounded box with a short line of text and a caret. The caret should stay taller than the text line.",
    stroke: "The box, text and caret all share the same stroke. Keep at least one unit between the text and the caret.",
    fill: "The box turns solid and the text and caret become transparent slots.",
    motion: "The text is typed in step by step while the caret follows and blinks.",
  },
  dropdown: {
    scale: "The same box as the text field, with a chevron on the right. The chevron is what tells you it opens.",
    stroke: "The chevron uses round joins so its point stays soft at heavier weights.",
    fill: "The box turns solid while the text line and chevron are cut out of it.",
    motion: "The chevron flips up as the menu opens and flips back down.",
  },
  asterisk: {
    scale: "Six arms of equal length meet in the center. Keep the arms long enough that the shape does not read as a dot.",
    stroke: "Round caps soften each arm. A heavier stroke crowds the center first.",
    fill: "A rounded plate fills in and the arms are cut out of it.",
    motion: "The marker turns one step and pulses to call attention to a required field.",
  },
  key: {
    scale: "A round bow on the left and a shaft with two teeth. The teeth are small, so check them at 16 pixels.",
    stroke: "The bow and shaft share one outline. Rounded corners on the teeth keep them from looking sharp.",
    fill: "The whole key turns solid and the hole in the bow becomes a transparent circle.",
    motion: "The key turns over as if in a lock, then turns back.",
  },
  form: {
    scale: "A tall page with three rows. Each row has a label dot and a field line, and the last field is shorter.",
    stroke: "The page outline and field lines share one weight. Keep the dots clear of the lines.",
    fill: "The page turns solid and the dots and field lines are cut out of it.",
    motion: "The fields clear and fill in again from top to bottom.",
  },
  signature: {
    scale: "A looping pen line sits on a baseline with the pen at its end. The loop should stay inside the left half.",
    stroke: "The signature and baseline are open strokes at every weight. The pen is the only closed shape.",
    fill: "The pen turns solid and the line across its tip becomes a transparent cut.",
    motion: "The pen travels back to the start and signs the line again.",
  },
};
