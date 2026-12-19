---
"modern-icon-react": patch
"modern-icon": patch
"modern-icon-vue": patch
"modern-icon-svelte": patch
---

Preserve the app's active selection during automatic hover, press and click animations. Outline icons with active set to false stay outlined, and selected icons stay filled when motion ends.

### Visual change to nine icons

ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Login, Logout, ExternalLink, Link and Code now appear as cut-outs on a rounded background when selected or rendered with `variant="filled"`. Their inactive outlines are unchanged. The cut-outs travel a shorter distance during clicks to stay inside the background.

Review screenshots and visual regression snapshots that show these icons in their active or filled states.
