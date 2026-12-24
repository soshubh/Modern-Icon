# Modern Icon MCP

A local, read-only Model Context Protocol server. The client starts a Node process over stdio. The server uses the same catalog, MiniSearch index and SVG generator as the gallery. It needs no account, network connection or API key at runtime.

## Prompt setup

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
## Changes in 0.3.1

### Published 2026-12-24 · 17 refined icons

- Film fills first, then scrolls its dividers upward while the frame stays still.
- Shuffle’s arrows now align. Recycle has curved turns, Motorcycle has a clearer silhouette and Slack uses a larger mark.
- Planet, CloudLightning, Store, PieChart and Student have clearer filled shapes. CloudSnow, SunDim and Divide use solid dots.
- FolderOpen, UserCog, Handshake and Vibrate are easier to read at small sizes.
