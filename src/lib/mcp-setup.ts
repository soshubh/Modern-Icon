import { mcpCommand, mcpLaunch } from "./mcp";
import { SITE_URL } from "./site";

export const setupPrompt = `Help me connect Modern Icon MCP to my AI assistant. Identify the client or ask which one I use. Check for Node.js 24+ and npm. If you can configure local stdio servers, add modern-icon using ${mcpCommand}. Preserve existing servers and avoid duplicates. Verify the connection by calling search_icons for "bookmark". If you cannot configure it, give me the steps for my client. If local MCP is unavailable, use ${SITE_URL}/ai.txt as a reference instead and tell me what you could verify.`;
const referencePrompt = `Use ${SITE_URL}/ai.txt as the Modern Icon reference. Ask which platform I use and help me add an animated icon with its original interactions. If you cannot read the link, ask me to paste the reference.`;
const servers = { "modern-icon": mcpLaunch };
const config = (key: string) => JSON.stringify({ [key]: servers }, null, 2);
export const clientSetups = [
  { name: "Claude Code", hint: "Run in your project terminal, then reconnect Claude Code.", value: `claude mcp add --transport stdio modern-icon -- ${mcpCommand}` },
  { name: "ChatGPT (web)", hint: "ChatGPT web requires a remote MCP server. Paste this prompt into chat to use the AI reference without a live connection.", value: referencePrompt, prompt: true },
  { name: "Codex CLI", hint: "Run in your terminal, then start a new Codex session.", value: `codex mcp add modern-icon -- ${mcpCommand}` },
  { name: "Claude Desktop", hint: "Merge the modern-icon entry into claude_desktop_config.json and restart Claude Desktop.", value: config("mcpServers") },
  { name: "Cursor", hint: "Merge the modern-icon entry into .cursor/mcp.json in your project.", value: config("mcpServers") },
  { name: "VS Code", hint: "Merge the modern-icon entry into .vscode/mcp.json in your workspace.", value: config("servers") },
  { name: "Other local MCP clients", hint: "Add a local stdio server named modern-icon. Use npx as the command and enter -y and modern-icon-mcp as separate arguments. For clients using mcpServers, merge this entry into settings.", value: config("mcpServers") },
];

export const setupIntro = "Use Node.js 24 or newer with npm to connect Modern Icon to Codex CLI, Claude Code, Claude Desktop, Cursor, VS Code, or another local MCP client.";
export const webHint = "For ChatGPT on the web, use the AI reference prompt instead.";
