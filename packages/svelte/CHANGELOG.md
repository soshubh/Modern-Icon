# modern-icon-svelte

## 0.5.2

### Patch Changes

- 002c0de: Link each package to the Modern Icon documentation and issue tracker, and add search keywords.

## 0.5.1

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.

## 0.5.0

### Minor Changes

- d5d85bb: Add 323 animated icons across navigation, communication, design, devices, and more.
- Add 323 animated icons in outline and filled variants, bringing the catalog to 526. New icons include airplanelanding, airplanetakeoff, alignbottom, aligncenter, alignleft.

## 0.4.1

### Patch Changes

- 73c2dda: Give selected icons a shared rebound, distinct bloom, sweep and directional fill timing, and staggered reveals for multi-part icons. Respect reduced motion for inset marks. Reverse the sequence on deselection, skip touch hover, and refine the geometry and motion of Home, Search, Bookmark, Chat, Folder, Play and Copy.

## 0.4.0

### Minor Changes

- Add 70 animated icons in outline and filled variants, bringing the catalog to 203. New icons include activity, areachart, asterisk, atsign, ban.

## 0.3.0

### Minor Changes

- Add opt-in loading, success, error, and disabled icon states

## 0.2.1

### Patch Changes

- 6ba15c3: Preserve the app's active selection during automatic hover, press and click animations. Outline icons with active set to false stay outlined, and selected icons stay filled when motion ends.
  
  ### Visual change to nine icons
  
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Login, Logout, ExternalLink, Link and Code now appear as cut-outs on a rounded background when selected or rendered with `variant="filled"`. Their inactive outlines are unchanged. The cut-outs travel a shorter distance during clicks to stay inside the background.
  
  Review screenshots and visual regression snapshots that show these icons in their active or filled states.

## 0.2.0

### Minor Changes

- 3ee8e7b: Add animated Moon, Clock, Calendar, Pin, Chat, Folder and Play icons in outline and filled styles.
- 3ee8e7b: Add 50 animated icons for navigation, common actions, media, devices and commerce. Each includes outline and filled variants.
- 3ee8e7b: Expand the catalog to 133 animated icons, including additional brand marks. The experimental Iconography icon is no longer included.
- 3ee8e7b: Add 16 interface icons and 10 monochrome social app icons with animated interactions and outline and filled variants.

### Patch Changes

- 17d367a: Set package licensing to MIT, document third-party marks, and add per-icon browser imports with tree-shakeable Vue and Svelte adapters.
- 3ee8e7b: Set the default stroke width to 1.25 units. Set an explicit width of 1.75 to keep the previous weight.
- 3ee8e7b: Adjust Bell and User to keep the clapper and head separate from the body at heavier stroke widths.
