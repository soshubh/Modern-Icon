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
  const [choice, setChoice] = useState("Codex CLI");
  const client = clientSetups.find(item => item.name === choice) ?? clientSetups[0];
  return (
    <div className="space-y-4">
      <InstallSnippet compact value={setupPrompt} label="Copy setup prompt" />
      <Divider />
      <InstallSnippet value={mcpCommand} label="Copy MCP server command" />
      <Divider />
      <div id="connect" className="grid scroll-mt-8 items-start gap-3 sm:grid-cols-[12rem_minmax(0,1fr)]">
        <div className="relative">
          <select aria-label="Choose your AI assistant" value={choice} onChange={event => setChoice(event.target.value)}
            className="w-full cursor-pointer appearance-none rounded-3xl border border-line-strong bg-surface py-3 pr-12 pl-4 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-accent">
            {clientSetups.map(({ name }) => <option key={name} value={name}>{name === "Other local MCP clients" ? "Other clients" : name}</option>)}
          </select>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
        <div aria-live="polite" className="min-w-0">
          {client.prompt ? (
            <a href="/ai.txt" target="_blank" rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between rounded-xl border border-line-strong bg-surface px-4 text-sm font-medium text-accent hover:underline focus-visible:outline-accent">
              Open AI reference ↗
            </a>
          ) : (
            <InstallSnippet key={choice} value={client.value} label={`Copy ${choice} setup`} />
          )}
        </div>
      </div>
    </div>
  );
}
