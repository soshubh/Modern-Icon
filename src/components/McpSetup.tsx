"use client";

import { useState } from "react";
import { clientSetups, setupPrompt } from "@/lib/mcp-setup";
import { mcpCommand } from "@/lib/mcp";
import { InstallSnippet } from "./InstallSnippet";

function Divider() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <span className="h-px flex-1 bg-line-strong" />or<span className="h-px flex-1 bg-line-strong" />
    </div>
  );
}

export function McpSetup() {
  const [choice, setChoice] = useState("");
  const client = clientSetups.find(item => item.name === choice);
  return (
    <div className="space-y-4">
      <InstallSnippet compact value={setupPrompt} label="Copy setup prompt" />
      <Divider />
      <div className="space-y-2">
        <p className="text-sm text-muted">Server command for local MCP settings · Node.js 24+ and <a href="https://www.npmjs.com/package/modern-icon-mcp" className="text-accent hover:underline">npm ↗</a></p>
        <InstallSnippet value={mcpCommand} label="Copy MCP server command" />
      </div>
      <Divider />
      <div id="connect" className="relative scroll-mt-8">
        <select aria-label="Choose your AI assistant" value={choice} onChange={event => setChoice(event.target.value)}
          className="w-full cursor-pointer appearance-none rounded-3xl border border-line-strong bg-surface py-3 pr-12 pl-4 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-accent">
          <option value="">Choose your AI assistant</option>
          {clientSetups.map(({ name }) => <option key={name}>{name}</option>)}
        </select>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      <div aria-live="polite" className="space-y-3 empty:hidden">
        {client && <>
          <p className="text-sm text-muted">{client.hint}</p>
          <InstallSnippet key={choice} compact={client.prompt} value={client.value} label={client.prompt ? "Copy ChatGPT prompt" : `Copy ${choice} setup`} />
        </>}
      </div>
    </div>
  );
}
