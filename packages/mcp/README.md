# Modern Icon MCP

A local, read-only Model Context Protocol server. The client starts a Node process over stdio. The server uses the same catalog, MiniSearch index and SVG generator as the gallery. It needs no account, network connection or API key at runtime.

## Connect from npm

Use Node.js 24 or newer. In Codex CLI, run

```sh
codex mcp add modern-icon -- npx -y modern-icon-mcp
```

For other stdio clients, use `npx` as the command and `["-y", "modern-icon-mcp"]` as the arguments. Restart the client and ask it to find a bookmark icon for React.

## Build from source

From the repository root with Node.js 24 and npm, run the following commands.

```sh
npm ci --legacy-peer-deps
npm run build:mcp
node -p "require('node:path').resolve('packages/mcp/dist/server.mjs')"
```

Set the client command to `node` and pass the printed absolute path as the only argument. For Codex CLI on macOS or Linux, run this from the same directory.

```sh
codex mcp add modern-icon -- node "$PWD/packages/mcp/dist/server.mjs"
```

Restart the client and ask it to find a bookmark icon for React. See the [setup guide](https://icon.whimsaas.online/mcp) for JSON configuration.

## Tools

| Tool | Example arguments |
| --- | --- |
| `search_icons` | `{"query":"save for later","limit":3}` |
| `list_icons` | `{"offset":0,"limit":20}` |
| `get_icon` | `{"name":"Bookmark"}` |
| `get_svg` | `{"name":"Heart","size":32,"color":"#C8F560","variant":"filled","strokeWidth":1.25}` |
| `get_installation` | `{"platform":"react"}` |
| `get_code` | `{"platform":"flutter","name":"Bookmark"}` |
| `get_documentation` | `{}` to list topics or `{"topic":"states"}` |

Supported platforms include `react`, `vue`, `svelte`, `javascript`, `react-native`, `swiftui`, `android-compose` and `flutter`. SVG output is static. Use the platform packages for animation.

Run `npm run test:mcp` from the root to rebuild and check all tools. Restart connected clients after rebuilding.
