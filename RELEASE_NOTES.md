# Modern Icon 0.2.1 migration notes

These notes cover the upgrade from 0.2.0 to 0.2.1. For current versions, see the [changelog](https://icon.whimsaas.online/changelog) and [installation instructions](README.md).

## Visual change to nine icons

ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Login, Logout, ExternalLink, Link and Code now appear as cut-outs on a rounded background when selected or rendered with `variant="filled"`. Their inactive outlines are unchanged. The cut-outs travel a shorter distance during clicks to stay inside the background.

Review screenshots and visual regression snapshots that show these icons in their active or filled states.

## Selection and motion

Web, Vue and Svelte now preserve explicit selection during hover, press and click animations. An outline icon with `active=true` stays filled when the animation ends. With `active=false`, it stays outlined throughout. The app still controls selection.

If you set a timer in 0.2.0 solely to prevent a fill reset, remove the timer and omit `state` to use automatic motion. Keep binding `active` to the selected value.
