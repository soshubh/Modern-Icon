# Modern Icon

Modern Icon provides animated outline and filled icons for four web and four native platforms.

[Gallery](https://icon.whimsaas.online/) · [Documentation](https://icon.whimsaas.online/documentation) · [Changelog](https://icon.whimsaas.online/changelog) · [AI reference](https://icon.whimsaas.online/ai.txt)

## Icon catalog

The source catalog contains **526 icons**, including [323 additions in seven batches](icon-batches.md). Try `ChevronDown` for navigation, `CalendarCheck` for a confirmed event or `GitBranch` for version control. See the [changelog](CHANGELOG.md) for release dates and platform versions.

Press **⌘K** on macOS or **Ctrl+K** on Windows and Linux to focus gallery search. Choose a platform on the homepage to copy its installation command, or [choose an MCP client](https://icon.whimsaas.online/mcp#connect) for client-specific setup.

## 17 refined icons · 2026-12-24

JavaScript, React, Vue and Svelte 0.5.1 · MCP 0.3.1 · React Native 0.3.0-alpha.7 · Flutter 0.3.0-alpha.5 · SwiftUI and Android Compose 0.3.0-alpha.4

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.

## Icon design guides

[Browse all guides](https://icon.whimsaas.online/guides), learn [how to design a consistent icon set](https://icon.whimsaas.online/iconography) or [create an interactive SVG icon](https://icon.whimsaas.online/create).

## Compare icon libraries

[Compare Modern Icon with 11 alternatives](https://icon.whimsaas.online/compare). Try live examples and compare motion, web and mobile packages, Figma workflows and AI-assisted development.

[Lucide](https://icon.whimsaas.online/compare/modern-icon-vs-lucide) · [Heroicons](https://icon.whimsaas.online/compare/modern-icon-vs-heroicons) · [Phosphor Icons](https://icon.whimsaas.online/compare/modern-icon-vs-phosphor) · [Tabler Icons](https://icon.whimsaas.online/compare/modern-icon-vs-tabler-icons) · [Font Awesome](https://icon.whimsaas.online/compare/modern-icon-vs-font-awesome) · [Material Symbols](https://icon.whimsaas.online/compare/modern-icon-vs-material-symbols) · [Bootstrap Icons](https://icon.whimsaas.online/compare/modern-icon-vs-bootstrap-icons) · [Remix Icon](https://icon.whimsaas.online/compare/modern-icon-vs-remix-icon) · [Feather](https://icon.whimsaas.online/compare/modern-icon-vs-feather) · [Radix Icons](https://icon.whimsaas.online/compare/modern-icon-vs-radix-icons) · [Iconify](https://icon.whimsaas.online/compare/modern-icon-vs-iconify)

## Web packages

Install the package for your framework.

| Install | Target | Source |
| --- | --- | --- |
| `npm install modern-icon` | JavaScript, Angular, Astro and other custom element consumers | [packages/web](packages/web/README.md) |
| `npm install modern-icon-react` | React 18–19 and Next.js | [library](library/README.md) |
| `npm install modern-icon-vue` | Vue 3 and Nuxt | [packages/vue](packages/vue/README.md) |
| `npm install modern-icon-svelte` | Svelte 5 and SvelteKit | [packages/svelte](packages/svelte/README.md) |

For offline or local installs, save the matching archive from [Documentation](https://icon.whimsaas.online/documentation#install) in `vendor/` and run `npm install ./vendor/<filename>` with its actual filename.

[Interaction guide](https://icon.whimsaas.online/documentation#states)

## Motion and selection

Web 0.3.0 adds optional `status` values for `loading`, `success` and `error`, plus `disabled`. Flutter supports these through ModernIconStatus and disabled.

`state` controls motion. Your app controls selection. On outline icons, `active=true` keeps the icon filled and `active=false` keeps it outlined throughout hover, press, click and idle. The filled variant stays filled either way.

Bind `active` to the same value as `aria-pressed` on a toggle or to the current route for navigation. A click plays the animation. Only your app changes the selection. In React, omitting `active` allows a brief fill on click.

### Button sizing

The [homepage navigation demo](https://icon.whimsaas.online/) keeps the last icon you select filled. Use Tab to move between buttons and Enter or Space to select one.

| Website control | Icon size | Stroke on the 24-unit grid |
| --- | ---: | ---: |
| Inline action | 16 px | 1.75 |
| Standalone action | 20 px | 1.5 |
| Navigation | 24 px | 1.5 |

The library defaults remain 24 px and a 1.25 stroke. For a React button, spread the handlers from `useIconState()` on the button and pass its `state` to the icon. Set `active={false}` on one-time actions such as Copy. Keep a visible label or give an icon-only button an accessible name.

## Mobile platforms

The mobile renderers share the icon catalog and support tap motion and app-controlled selection. These are alpha integrations.

| Platform | Installation | Distribution |
| --- | --- | --- |
| [React Native / Expo](native/react-native/README.md) | `npm install modern-icon-native@alpha` | [npm](https://www.npmjs.com/package/modern-icon-native) |
| [SwiftUI](native/swift/README.md) | Add `https://github.com/soshubh/Modern-Icon.git` in Xcode with exact version `0.3.0-alpha.4`; link `ModernIcon` | [SwiftUI guide](https://icon.whimsaas.online/swiftui) |
| [Android Jetpack Compose](native/compose/README.md) | `implementation("io.github.soshubh:modern-icon-compose:0.3.0-alpha.4")` | [Maven Central](https://central.sonatype.com/artifact/io.github.soshubh/modern-icon-compose) |
| [Flutter](native/flutter/README.md) | `flutter pub add modern_icon:0.3.0-alpha.5` | [pub.dev](https://pub.dev/packages/modern_icon) |

For Expo, first run `npx expo install react-native-svg`. Bare React Native apps need a compatible `react-native-svg` 15.x. See [mobile setup and examples](native/README.md) and the [website documentation](https://icon.whimsaas.online/documentation#mobile).

## Modern Icon for Figma

Preview motion, insert editable vectors and copy SVG or animated toggle examples in Design, FigJam, Slides and Buzz. The plugin is in review and the Community listing may be unavailable until approval.

[Plugin guide](https://icon.whimsaas.online/figma) · [Figma Community](https://www.figma.com/community/plugin/1716764884378080338) · [Build locally](Modern%20Icon/README.md)

## Modern Icon MCP

Use [Modern Icon MCP](https://www.npmjs.com/package/modern-icon-mcp) to search icons, export SVGs and get code examples for all eight platforms. Your assistant runs the published package on your computer. You can skip cloning the repository and building from source.

### Prompt setup

<!-- BEGIN:mcp-setup -->
Use Node.js 24 or newer with npm to connect Modern Icon to Codex CLI, Claude Code, Claude Desktop, Cursor, VS Code, or another local MCP client. For ChatGPT on the web, use the AI reference prompt instead.

<details>
<summary>Show setup prompt</summary>

```text
Help me connect Modern Icon MCP to my AI assistant. Identify the client or ask which one I use. Check for Node.js 24+ and npm. If you can configure local stdio servers, add modern-icon using npx -y modern-icon-mcp. Preserve existing servers and avoid duplicates. Verify the connection by calling search_icons for "bookmark". If you cannot configure it, give me the steps for my client. If local MCP is unavailable, use https://icon.whimsaas.online/ai.txt as a reference instead and tell me what you could verify.
```

</details>

Or use this command in your local MCP server settings.

```sh
npx -y modern-icon-mcp
```

**Or [choose your AI assistant](https://icon.whimsaas.online/mcp#connect)**

| Assistant | Setup |
| --- | --- |
| Claude Code | `claude mcp add --transport stdio modern-icon -- npx -y modern-icon-mcp` |
| ChatGPT (web) | [Use the AI reference](https://icon.whimsaas.online/ai.txt) for guidance without a live connection. |
| Codex CLI | `codex mcp add modern-icon -- npx -y modern-icon-mcp` |
| Claude Desktop | Merge the modern-icon entry into claude_desktop_config.json and restart Claude Desktop. [Copy JSON](https://icon.whimsaas.online/mcp#connect) |
| Cursor | Merge the modern-icon entry into .cursor/mcp.json in your project. [Copy JSON](https://icon.whimsaas.online/mcp#connect) |
| VS Code | Merge the modern-icon entry into .vscode/mcp.json in your workspace. [Copy JSON](https://icon.whimsaas.online/mcp#connect) |
| Other local MCP clients | Add a local stdio server named modern-icon. Use npx as the command and enter -y and modern-icon-mcp as separate arguments. For clients using mcpServers, merge this entry into settings. [Copy JSON](https://icon.whimsaas.online/mcp#connect) |

After connecting a local server, check for `search_icons` and try this prompt.
<!-- END:mcp-setup -->

> Use Modern Icon to make a Bookmark toggle in React. Keep the original animations and show when the bookmark is selected.

MCP 0.2.0+ generates interactive code for every icon on all eight platforms. Use `get_interactive_code` for any name or slug, or `get_catalog_code` for the full catalog. Pass `nextOffset` as `offset` until it returns `null`. On earlier versions, ask for `get_code` and the states guide. Use `get_svg` for static artwork.

[Explore the tools](https://icon.whimsaas.online/mcp#tools) · [Server README](packages/mcp/README.md)

## Release history

The [GitHub changelog](CHANGELOG.md) and [website changelog](https://icon.whimsaas.online/changelog) share the same history. The [Universal section](CHANGELOG.md#universal) summarizes changes across all eight platforms. See the [SwiftUI release status](CHANGELOG.md#swiftui) for the version available in Xcode. The December 22 update refined press and selection feedback for all 203 web icons. Seven icons also received individual geometry or motion changes across web and native platforms — Search, Bookmark, Chat, Copy, Home, Folder and Play. See the [0.2.1 migration notes](RELEASE_NOTES.md) for older selection and motion behavior.

Add website updates to [src/CHANGELOG.md](src/CHANGELOG.md) under a dated heading. Use the package release workflow below for package changes. Run `npm run assets` to regenerate the root changelog and AI reference, then commit the generated changes alongside the source notes.

## Development

Run `npm ci --legacy-peer-deps` and `npm run dev`. The legacy peer setting accommodates the existing ESLint plugin peer ranges. Add icons to `src/lib/icons.ts` with a unique PascalCase name and lowercase slug. Motion lives in `src/components/motion.css`.

- `npm run build:icons` regenerates all four dist directories.
- `npm run pack:icons` rebuilds and writes all four archives to the repository root.
- `npm run test:style` checks the catalog against the [icon style guide](ICON-STYLE.md) in Chrome.
- `npm run test:icons` installs the React archive and checks types, server rendering and SVG files.
- `npm run test:packages` installs the three other archives and verifies their types and animations in Chrome.
- `npm run test:web` checks the running gallery in Chrome. Set BASE_URL for a server other than http://localhost:3000.

## Web and AI integrations

The /ai.txt endpoint provides the full project reference, including architecture, platform examples, development and verification guidance, and the shared icon catalog. The coding assistant needs access to the target project to detect the framework. The gallery performs no repository inspection or model calls.

Development startup and production builds regenerate the browser module and installable archives under public/. Run `npm run assets` to refresh downloads after editing icons during a running dev session.

## Bundle size monitoring

Use Node 24 and run `npm run size`. The check rebuilds the workspaces, minifies consumer imports with esbuild and compares gzip bytes with `bundle-sizes.json`. Each framework example imports Heart with its motion styles. JavaScript measures both Heart alone and the full catalog. Framework runtimes are external. CSS and JS are compressed separately. These figures measure browser payloads and exclude npm archive metadata.

Each package may grow by up to 10% above its recorded gzip baseline, rounded up to a whole byte. Exceeding any limit exits with a failure. The Bundle size GitHub Actions workflow runs on pull requests and pushes to main. Review the table in the job summary. For an intentional change, run `npm run size:update` and review the baseline diff before committing it.

## Release with Changesets

The private gallery, MCP server and four independently versioned web packages share one checks workflow.
A push to main or a pull request selects affected checks. Shared icon changes run all platform checks.
Website deployment stays with the existing hosting integration.

New icon slugs are detected against `released-icons.json`. Commit the source and motion styles together. CI renders the native catalogs for testing and prepares a version PR with updated exports, release notes, README entries and a new snapshot. Review that PR before merging. Keep the snapshot unchanged when adding icons. For local checks run `npm run build:native` and `node scripts/ci/catalog.mjs`. Review any bundle budget increase before running `npm run size:update`.

New icons automatically include `modern-icon-mcp` in the catalog version PR. For MCP-only changes run `npm run changeset`, select only `modern-icon-mcp`, choose the version bump and describe the change. Commit the generated note with the code.

1. For changes beyond new icons, use `npm run changeset` for web packages. Select all four for a shared icon or animation. For native changes add a [native release note](.native-releases/README.md). Include user-visible changes and update API examples with the code.
2. Push the notes with the change. After checks, GitHub opens or refreshes the version PR. Enable GitHub Actions to create pull requests in repository settings. Keep the automation/package-versions branch reserved for this workflow.
3. Review the versions, README updates and changelogs. Merging the version PR authorizes npm publication of changed stable web and MCP versions after checks. The same rule applies to direct version bumps on main. Configure the npm trusted publisher for `release.yml` in `soshubh/Modern-Icon`. MCP uses GitHub OIDC without an npm token.
4. Follow [native releases](native/RELEASING.md) for native publishing. The Actions summary lists source versions, check results and npm publication outcomes. Manual runs default to checks only. To retry from the corrected commit, start a new run of Modern Icon checks and releases on main and select **Publish missing web and MCP versions to npm**. This checks all platforms and retries the current stable web and MCP versions. Already published versions are skipped.

## Bundle measurements for the 526-icon catalog

The React Heart component with motion styles totals **12.0 KB gzip**, excluding React. The full JavaScript web component with all 526 icons and animations totals **73.7 KB gzip**.

These measurements use decimal KB and exclude framework runtimes. JavaScript and CSS are compressed separately and their gzip sizes are added together.

| Import pattern | Minified | Gzip |
| --- | ---: | ---: |
| JavaScript full catalog (`import "modern-icon"`) | 246.2 KB | 73.7 KB |
| JavaScript Heart only (`import "modern-icon/icons/heart"`) | 76.3 KB | 14.9 KB |
| React Heart + styles | 59.1 KB | 12.0 KB |
| Vue Heart | 76.5 KB | 15.0 KB |
| Svelte Heart | 76.8 KB | 15.2 KB |

The JavaScript package supports per-icon imports. Vue and Svelte include the shared renderer once and only the imported icon definitions. Run `npm run size` to check for regressions. A passing result means gzip size is within 10% growth of the committed baseline.

## License and third-party marks

The code and original icon artwork are available under the [MIT License](LICENSE). Brand icons are included for identification; their marks remain the property of their respective owners. See [THIRD-PARTY-MARKS.md](THIRD-PARTY-MARKS.md).
