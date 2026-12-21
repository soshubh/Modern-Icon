import Link from "next/link";
import { InstallSnippet } from "@/components/InstallSnippet";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { ICONS } from "@/lib/icons";
import { mcpPlatforms, mcpTools } from "@/lib/mcp";
import { pageMetadata } from "@/lib/site";

const description = `Give your AI assistant access to all ${ICONS.length} Modern Icon designs. Search by intent, export SVGs and get integration examples for eight platforms.`;
export const metadata = pageMetadata({ title: "MCP server · Modern Icon", description, path: "/mcp" });

const sections = [
  { id: "setup", title: "Build locally" },
  { id: "connect", title: "Connect your assistant" },
  { id: "try", title: "Try a prompt" },
  { id: "tools", title: "Available tools" },
  { id: "troubleshooting", title: "Troubleshooting" },
];

const setup = `git clone https://github.com/soshubh/Modern-Icon.git
cd Modern-Icon`;
const build = `npm ci --legacy-peer-deps
npm run build:mcp`;
const config = JSON.stringify({
  mcpServers: {
    "modern-icon": { command: "node", args: ["/absolute/path/to/Modern-Icon/packages/mcp/dist/server.mjs"] },
  },
}, null, 2);
const prompts = [
  "Use Modern Icon to find three icons for saving an article. Explain which one fits best.",
  "Show me how to install Modern Icon and add a Bookmark toggle in React. Keep it filled while selected.",
  "Return a 32px filled Heart SVG in #C8F560 using Modern Icon.",
];

export default function McpPage() {
  return (
    <PlatformGuideLayout title="Modern Icon MCP" description={description} sections={sections} showBackLink={false}>
      <section id="setup" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Build locally</h2>
        <p>The Model Context Protocol (MCP) lets an assistant call tools on your computer. Modern Icon runs locally over standard input and output (stdio). Its tools read the bundled catalog and return text or SVG. They never edit your files or install packages.</p>
        <p className="text-muted">Use Git, Node.js 24 and npm. If you already have the repository, open its root directory and skip the clone step.</p>
        <InstallSnippet value={setup} label="Copy clone commands" />
        <p>Install the dependencies and build the server.</p>
        <InstallSnippet value={build} label="Copy build commands" />
      </section>
      <section id="connect" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Connect your assistant</h2>
        <p>Choose one setup below. Your client launches the server when it connects. Keep the repository on your computer.</p>
        <h3 className="font-medium">Codex CLI</h3>
        <p className="text-muted">From the repository root in macOS or Linux, run this command and start a new Codex session.</p>
        <InstallSnippet value={'codex mcp add modern-icon -- node "$PWD/packages/mcp/dist/server.mjs"'} label="Copy Codex command" />
        <h3 className="font-medium">VS Code and other JSON clients</h3>
        <p className="text-muted">Run this command from the repository root to print the full server path.</p>
        <InstallSnippet value={`node -p "require('node:path').resolve('packages/mcp/dist/server.mjs')"`} label="Copy path lookup command" />
        <p>Replace the example path below. For Windows paths, use forward slashes. Merge the entry with any existing servers and reload your client.</p>
        <p className="text-muted">For VS Code, use <code>.vscode/mcp.json</code> in your app workspace.</p>
        <InstallSnippet value={config.replace('"mcpServers"', '"servers"')} label="Copy VS Code configuration" />
        <p className="text-muted">For clients that use <code>mcpServers</code>, use this configuration instead.</p>
        <InstallSnippet value={config} label="Copy MCP configuration" />
      </section>
      <section id="try" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Try a prompt</h2>
        <p>Check that your assistant lists Modern Icon and its seven tools. Paste a prompt into chat and approve the tool call if asked.</p>
        {prompts.map((prompt, i) => <InstallSnippet key={prompt} value={prompt} label={`Copy example prompt ${i + 1}`} />)}
      </section>
      <section id="tools" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Available tools</h2>
        <dl className="divide-y divide-line-strong">
          {Object.entries(mcpTools).map(([name, summary]) => (
            <div key={name} className="space-y-1 py-4">
              <dt className="font-mono text-sm text-accent">{name}</dt>
              <dd className="text-muted">{summary}</dd>
            </div>
          ))}
        </dl>
        <p>Use these platform names with <code>get_code</code> and <code>get_installation</code>.</p>
        <div className="flex flex-wrap gap-2">
          {mcpPlatforms.map(id => <code className="rounded-full bg-surface-2 px-3 py-1 text-sm" key={id}>{id}</code>)}
        </div>
      </section>
      <section id="troubleshooting" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Troubleshooting</h2>
        <p>Run the connection test from the repository root. It rebuilds the server and calls every tool through an MCP client.</p>
        <InstallSnippet value="npm run test:mcp" label="Copy MCP test command" />
        <p className="text-muted">If the test passes but the client cannot connect, check the server path and replace node with the full executable path from <code>node -p process.execPath</code>. Restart the client after rebuilding for a new catalog.</p>
        <p>For assistants without local tool support, use the <a href="/ai.txt" className="text-accent hover:underline">AI reference</a> or browse the <Link href="/documentation" className="text-accent hover:underline">installation guides</Link>.</p>
      </section>
    </PlatformGuideLayout>
  );
}
