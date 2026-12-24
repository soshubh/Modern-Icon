# Modern Icon for Figma

Search the shared Modern Icon catalog, preview interactions, and insert editable static vectors. Favorites and recent icons are saved locally. Copy SVG for custom styling or choose a platform for an animated toggle example with default styling.

## Local plugin update · 2026-12-24

The 526-icon catalog includes [17 refinements](CHANGELOG.md), including the Film preview and clearer filled shapes. Community publication is unconfirmed.

## Development

Use Node.js 24 and run these commands from the repository root.

```sh
npm ci --legacy-peer-deps
npm ci --prefix "Modern Icon"
npm run build:figma
```

In Figma Desktop, choose **Plugins → Development → Modern Icon**. If missing, use **Import plugin from manifest** and select this folder’s manifest.json.

Select an icon and click Insert. In Slides, focus a slide first. In Buzz, select a frame first.

Run `npm run watch:figma` during development and reopen the plugin after changes. The build generates code.js and ui.html alongside the manifest. Keep the registered plugin ID when rebuilding.
