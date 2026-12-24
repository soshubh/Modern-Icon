"use client";

import Image from "next/image";
import { useState } from "react";
import { clientSetups, setupPrompt } from "@/lib/mcp-setup";
import { mcpCommand } from "@/lib/mcp";
import { ICONS } from "@/lib/icons";
import { AnimatedIcon } from "./AnimatedIcon";
import { buttonIcon } from "./useActionIcon";
import { InstallSnippet } from "./InstallSnippet";

const clients = [
  ["Codex CLI", "codex.svg", "terminal"],
  ["Claude Code", "claude-code.svg", "terminal"],
  ["Cursor", "cursor.svg", ".cursor/mcp.json"],
  ["VS Code", "vscode.png", ".vscode/mcp.json"],
  ["Claude Desktop", "claude.svg", "claude_desktop_config.json"],
  ["ChatGPT (web)", "chatgpt.svg", "Reference prompt"],
  ["Other local MCP clients", null, "MCP settings · JSON"],
] as const;

const moreIcon = ICONS.find(icon => icon.slug === "more")!;

export function McpSetup() {
  const [choice, setChoice] = useState(0);
  const [name, , title] = clients[choice];
  const client = clientSetups.find(item => item.name === name)!;

  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <p className="text-muted">Ask your assistant to set up Modern Icon, or copy the command to launch the server locally.</p>
        <div className="grid gap-3 lg:grid-cols-[auto_minmax(0,1fr)]">
          <InstallSnippet compact value={setupPrompt} label="Copy setup prompt" />
          <InstallSnippet value={mcpCommand} label="Copy MCP server command" />
        </div>
      </div>
      <div id="connect" className="scroll-mt-8 space-y-2">
        <h3 className="font-medium">Choose your client</h3>
        <p className="mb-4 text-sm leading-6 text-muted">Local setup requires Node.js 24 or newer and npm.</p>
        <div role="group" aria-label="Choose your AI assistant" className="grid grid-cols-2 gap-1 rounded-2xl bg-surface p-1 shadow-inner ring-1 ring-inset ring-line sm:grid-cols-3 lg:flex lg:flex-wrap">
          {clients.map(([label, logo], index) => {
            const selected = index === choice;
            return (
              <button key={label} type="button" aria-label={label} aria-pressed={selected} aria-controls="client-setup"
                onClick={() => setChoice(index)}
                className="flex min-h-11 grow cursor-pointer items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-muted transition-colors last:col-span-full hover:text-foreground focus-visible:outline-accent aria-pressed:bg-client-selected aria-pressed:text-foreground aria-pressed:shadow-md aria-pressed:ring-1 aria-pressed:ring-line-strong motion-reduce:transition-none lg:min-h-9 lg:justify-center lg:text-[13px]">
                {logo ? (
                  <Image src={`/mcp-clients/${logo}`} alt="" width={buttonIcon.inline.size} height={buttonIcon.inline.size} unoptimized className="shrink-0" />
                ) : (
                  <AnimatedIcon icon={moreIcon} {...buttonIcon.inline} active={selected} />
                )}
                {label === "Other local MCP clients" ? "Other" : label.split(" (")[0].replace("Codex CLI", "Codex")}
              </button>
            );
          })}
        </div>
        <div id="client-setup" className="space-y-3">
          <InstallSnippet key={name} title={title} value={client.value} label={`Copy ${name} setup`} />
          <p aria-live="polite" className="text-sm leading-6 text-muted">
            {client.hint.split(/(claude_desktop_config\.json|\.(?:cursor|vscode)\/mcp\.json|modern-icon-mcp|modern-icon|mcpServers|npx)/g).map((part, i) =>
              i % 2 ? <code key={i} className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-xs break-all text-foreground">{part}</code> : part
            )}
            {client.prompt && <> <a href="/ai.txt" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Open AI reference ↗</a></>}
          </p>
        </div>
      </div>
    </div>
  );
}
