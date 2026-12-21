import Link from "next/link";
import { InstallSnippet } from "@/components/InstallSnippet";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { ICONS } from "@/lib/icons";
import { codexSetup, mcpLaunch, mcpPlatforms, mcpTools } from "@/lib/mcp";
import { pageMetadata } from "@/lib/site";

const description = `Give your AI assistant access to all ${ICONS.length} Modern Icon designs. Search by intent, export SVGs and get integration examples for eight platforms.`;
export const metadata = pageMetadata({ title: "MCP server · Modern Icon", description, path: "/mcp" });

const sections = [
  { id: "setup", title: "Connect Codex" },
  { id: "connect", title: "Other MCP clients" },
  { id: "try", title: "Try a prompt" },
  { id: "tools", title: "Available tools" },
  { id: "troubleshooting", title: "Troubleshooting" },
];

const servers = { "modern-icon": mcpLaunch };
const prompts = [
  "Use Modern Icon to find a bookmark icon and show me how to use it in React.",
  "Use Modern Icon to find three icons for saving an article. Explain which one fits best.",
  "Show me how to install Modern Icon and add a Bookmark toggle in React. Keep it filled while selected.",
  "Return a 32px filled Heart SVG in #C8F560 using Modern Icon.",
];

export default function McpPage() {
  return (
    <PlatformGuideLayout title="Modern Icon MCP" description={description} sections={sections} showBackLink={false}>
      <section id="setup" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Connect Codex</h2>
        <p>With Node.js 24 or newer and npm installed, run this once in your terminal. You can skip cloning the repository and building from source.</p>
        <InstallSnippet value={codexSetup} label="Copy Codex command" />
        <p>Check that <code>modern-icon</code> is enabled in the server list.</p>
        <InstallSnippet value="codex mcp list" label="Copy verification command" />
        <p>Start a new Codex session and <a href="#try" className="text-accent hover:underline">try a prompt</a>.</p>
        <p className="text-muted">Your assistant uses the Model Context Protocol (MCP) to run the <a className="text-accent hover:underline" href="https://www.npmjs.com/package/modern-icon-mcp">npm package ↗</a> on your computer. The first download requires internet access. The tools read the bundled catalog without editing your files or requiring a Modern Icon API key.</p>
      </section>
      <section id="connect" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Other MCP clients</h2>
        <p>For a local stdio connection, set the command to <code>{mcpLaunch.command}</code> and the arguments to <code>{JSON.stringify(mcpLaunch.args)}</code>. Alternatively, use the JSON for your client. Merge the modern-icon entry with any existing servers and restart the client.</p>
        <h3 className="font-medium">VS Code</h3>
        <p className="text-muted">Use <code>.vscode/mcp.json</code> in your workspace.</p>
        <InstallSnippet value={JSON.stringify({ servers }, null, 2)} label="Copy VS Code configuration" />
        <h3 className="font-medium">Clients that use mcpServers</h3>
        <InstallSnippet value={JSON.stringify({ mcpServers: servers }, null, 2)} label="Copy MCP configuration" />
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
        <p>Check that Node.js is version 24 or newer and that your client can find <code>npx</code>. In Codex, confirm that Modern Icon appears in the server list.</p>
        <InstallSnippet value={"node --version\nnpx --version\ncodex mcp list"} label="Copy Codex diagnostic commands" />
        <p className="text-muted">If you already connected a source build, it will keep using that local file. To switch to npm, update the existing entry to use the command and arguments above, then restart your client.</p>
        <p>For assistants without local tool support, use the <a href="/ai.txt" className="text-accent hover:underline">AI reference</a> or browse the <Link href="/documentation" className="text-accent hover:underline">installation guides</Link>.</p>
      </section>
    </PlatformGuideLayout>
  );
}
