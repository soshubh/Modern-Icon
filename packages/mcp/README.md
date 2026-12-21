# Modern Icon MCP

A local, read-only Model Context Protocol server. The client starts a Node process over stdio. The server uses the same catalog, MiniSearch index and SVG generator as the gallery. It needs no account, network connection or API key at runtime.

## Connect from npm

Use an AI assistant that supports local MCP servers over stdio. With Node.js 24 or newer and npm installed, open the assistant’s MCP settings and add a server named `modern-icon`. Use this launch command.

```sh
npx -y modern-icon-mcp
```

If the settings use separate fields, enter `npx` as the command and add `-y` and `modern-icon-mcp` as two arguments in that order. For JSON settings, see the [configuration examples](https://icon.whimsaas.online/mcp#connect).

Save and reconnect. Check that `search_icons` appears in the tool list, then try this prompt.

> Use Modern Icon to find an icon for saving an article and show me how to use it in React.

## Build from source

From the repository root with Node.js 24 and npm, run the following commands.

```sh
npm ci --legacy-peer-deps
npm run build:mcp
node -p "require('node:path').resolve('packages/mcp/dist/server.mjs')"
```

Set the client command to `node` and pass the printed absolute path as the only argument. Restart the client after rebuilding.

## Interactive code for the whole catalog

Every icon in the installed release supports interactive code on all eight platforms. The names below are examples. Use any name or slug from `list_icons` with `get_interactive_code`, `get_animation` or `get_animated_svg`.

To retrieve every example, call `get_catalog_code` with a platform. Each page includes separate snippets in `icons`, the catalog total and `nextOffset`. Pass that value as `offset` on the next call until it is `null`. Pages default to 10 icons and support up to 20. Install the platform package once.

## Tools

| Tool | Example arguments |
| --- | --- |
| `search_icons` | `{"query":"save for later","limit":3}` |
| `list_icons` | `{"offset":0,"limit":20}` |
| `get_icon` | `{"name":"Bookmark"}` |
| `get_catalog_code` | `{"platform":"react","offset":0,"limit":10}` |
| `get_interactive_code` | `{"name":"Heart","platform":"react"}` |
| `get_animation` | `{"name":"Bell"}` |
| `get_animated_svg` | `{"name":"Star","size":48}` |
| `get_svg` | `{"name":"Heart","size":32,"color":"#C8F560","variant":"filled","strokeWidth":1.25}` |
| `get_installation` | `{"platform":"react"}` |
| `get_code` | `{"platform":"flutter","name":"Bookmark"}` |
| `get_documentation` | `{}` to list topics or `{"topic":"states"}` |

Supported platforms include `react`, `vue`, `svelte`, `javascript`, `react-native`, `swiftui`, `android-compose` and `flutter`. Use `get_interactive_code` for a working toggle with the platform package. For navigation, bind `active` to the current route.

`get_animation` returns the original web motion and keyframes. `get_animated_svg` plays an outline preview on load and supports hover and press when inlined. It respects reduced motion. Use the package for persistent selection and liquid fills. `get_svg` remains static.

Run `npm run test:mcp` from the root to rebuild and check all tools. Restart connected clients after rebuilding.

<!-- latest-release -->
## Changes in 0.2.0

### Minor Changes

- 3e7bfcf: Generate interactive code for any icon or the full catalog in pages across all eight platforms. Include original web motion data and script-free SVG previews. Keep static SVG exports unchanged.
