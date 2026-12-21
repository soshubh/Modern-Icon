import Link from "next/link";
import { InstallSnippet } from "@/components/InstallSnippet";
import { PlatformGuideLayout, guideHeadingClass, guideSectionClass } from "@/components/PlatformGuideLayout";
import { ICONS } from "@/lib/icons";
import { McpSetup } from "@/components/McpSetup";
import { mcpPlatforms, mcpTools } from "@/lib/mcp";
import { pageMetadata } from "@/lib/site";

const description = `Give your AI assistant access to all ${ICONS.length} Modern Icon designs. Search by intent, export SVGs and get interactive code for any icon across eight platforms.`;
export const metadata = pageMetadata({ title: "Icon MCP Server for AI Assistants | Modern Icon", description, path: "/mcp" });

const sections = [
  { id: "setup", title: "MCP setup" },
  { id: "try", title: "Try a prompt" },
  { id: "tools", title: "Available tools" },
  { id: "troubleshooting", title: "Troubleshooting" },
];

const prompts = [
  "Use get_catalog_code to build a React gallery of every Modern Icon. Follow all pages, preserve each icon’s motion and let me toggle each selection.",
  "Use Modern Icon to find three icons for saving an article. Explain which one fits best.",
  "Show me how to install Modern Icon and add a Bookmark toggle in React. Keep it filled while selected.",
  "Return a 32px filled Heart SVG in #C8F560 using Modern Icon.",
];

export default function McpPage() {
  return (
    <PlatformGuideLayout title="Modern Icon MCP" description={description} sections={sections} showBackLink={false}>
      <section id="setup" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>MCP setup</h2>
        <McpSetup />
      </section>
      <section id="try" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Try a prompt</h2>
        <p>Check that your assistant lists Modern Icon and its {Object.keys(mcpTools).length} tools. Paste a prompt into chat and approve the tool call if asked.</p>
        {prompts.map((prompt, i) => <InstallSnippet key={prompt} value={prompt} label={`Copy example prompt ${i + 1}`} />)}
      </section>
      <section id="tools" className={guideSectionClass}>
        <h2 className={guideHeadingClass}>Available tools</h2>
        <p>Every icon in the installed catalog supports code generation. Choose any name or slug from <code>list_icons</code>, or request the whole catalog with <code>get_catalog_code</code>. Specify a platform and pass each <code>nextOffset</code> back as <code>offset</code> until it returns <code>null</code>.</p>
        <p>For buttons and navigation, ask for <code>get_interactive_code</code> to keep the original package animations and selected state. Use <code>get_animated_svg</code> for an outline preview or <code>get_svg</code> for a static asset.</p>
        <p className="text-muted">The animation tools require modern-icon-mcp 0.2.0 or later. With 0.1.0, use <code>get_code</code> and the states guide.</p>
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
        <p>Check that Node.js is version 24 or newer and that your client can find <code>npx</code>. In your assistant’s MCP settings, confirm that Modern Icon appears in the server list.</p>
        <InstallSnippet value={"node --version\nnpx --version"} label="Copy version checks" />
        <p className="text-muted">If you already connected a source build, it will keep using that local file. To switch to npm, update the existing entry to use the command and arguments above, then restart your client.</p>
        <p>For assistants without local tool support, use the <a href="/ai.txt" className="text-accent hover:underline">AI reference</a> or browse the <Link href="/documentation" className="text-accent hover:underline">installation guides</Link>.</p>
      </section>
    </PlatformGuideLayout>
  );
}
