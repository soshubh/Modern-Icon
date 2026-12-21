# Modern Icon roadmap

[Modern Icon](README.md) · [Release history](https://icon.whimsaas.online/changelog)

Modern Icon helps teams add motion and feedback to everyday controls. The open items below are proposals.

## Available today

| Feature | Support |
| --- | --- |
| Persistent selected state | `active` prop keeps icons filled (liquid fill) |
| Vue / other frameworks | React, Vue, Svelte, `<modern-icon>` web component; alpha React Native, SwiftUI, Compose, Flutter |
| TypeScript, SSR, Next.js | Types shipped; this site runs on Next.js 16 |
| Reduced motion | Icons stay still and fills switch instantly |
| Export | Copy SVG / TSX / React / prompt; download SVG / TSX / PNG with color, stroke width and resolution |
| Licensing | [MIT](LICENSE) and [brand notices](THIRD-PARTY-MARKS.md) |

## Phase 1 — Make features easier to find

- [ ] Proof strip on the home page: frameworks, TypeScript, reduced motion, MIT, size per icon
- [ ] Measure real bundle size per icon and for the full package at build time; show it instead of only the Heart figure
- [ ] Move the icon gallery higher so the first screen demonstrates the product
- [ ] Larger preview in the icon panel, with export as a clear first-class section

## Phase 2 — Motion controls

- [ ] Speed presets: Fast / Normal / Slow (`speed` prop, one CSS variable scaling every duration)
- [ ] Motion intensity presets: Subtle / Normal / Expressive (scales movement and rotation)
- [x] Disabled state: dimmed, no hover, press or click response (`disabled` prop)
- [ ] Loop control in the preview and an optional `loop` prop
- [ ] Light / dark background toggle in the icon panel
- [ ] Exported code includes the chosen speed and intensity

## Phase 3 — Feedback states

- [x] Shared Loading (spinner), Success (green) and Error (red) for every icon via `status`
- [x] State picker in the icon panel; copied React code includes the state
- [x] Document the state API in Documentation and `/ai.txt`
- [ ] Optional custom versions for a few icons where the meaning is built in
  - Download: progress, then check
  - Send: sending, then sent
  - Save: saving, then saved

## Phase 4 — Catalog growth

- [ ] Grow the catalog from 203 toward 250 icons, prioritized by real UI use: forms and input, files, status and feedback, data and dashboards, finance and payments
- [ ] Every new icon: unique click animation, passes the grid, margin and style tests
- [ ] Collections: save icons locally, plus built-in sets (Navigation, Commerce, Feedback) exportable together

## Phase 5 — Ecosystem and adoption

- [ ] Track npm downloads per package to validate adoption first
- [ ] Figma plugin: browse, preview motion, hand off code
- [ ] Storybook examples and a small playground
- [ ] Explore monetization: premium packs, team collections, custom sets

## Deliberately not doing (for now)

- 300 to 500 icons as an early goal: quality and unique motion per icon are the moat
- Free-form duration and easing inputs: presets keep the motion system consistent
