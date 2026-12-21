#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { version } from "./package.json";
import { ICONS, DEFAULT_STROKE, type IconDef } from "../../src/lib/icons";
import { searchIcons } from "../../src/lib/icon-search";
import { buildSvg } from "../../src/lib/export";
import { guide, mobileGuidePath, mobilePlatforms, packages } from "../../src/lib/guide";
import { mcpPlatforms, mcpTools } from "../../src/lib/mcp";
import { SITE_URL } from "../../src/lib/site";

const server = new McpServer({ name: "modern-icon", version });
const platform = z.enum(mcpPlatforms);
type Platform = z.infer<typeof platform>;
const name = z.string().trim().min(1).max(100).describe("Exact icon name or slug from search_icons");
const limit = z.number().int().min(1).max(50).default(12);

function tool(key: keyof typeof mcpTools) {
  return { description: mcpTools[key], annotations: { readOnlyHint: true, openWorldHint: false } };
}

function reply(data: unknown, isError = false) {
  const text = typeof data === "string" ? data : JSON.stringify(data);
  return { content: [{ type: "text" as const, text }], isError };
}

function summary({ name, slug, tags }: IconDef) {
  return { name, slug, tags };
}

function lookup(value: string, render: (icon: IconDef) => unknown) {
  const key = value.toLowerCase();
  const icon = ICONS.find(item => item.slug === key || item.name.toLowerCase() === key);
  return icon ? reply(render(icon)) : reply("Unknown icon. Use search_icons to find the exact name.", true);
}

function installation(id: Platform) {
  const key = id === "javascript" ? "web" : id === "android-compose" ? "compose" : id;
  const web = packages.find(pkg => pkg.framework.toLowerCase() === key);
  if (web) return {
    install: web.install, package: web.npmUrl, guide: SITE_URL + "/documentation#" + key,
    ...(id === "react" && { setup: 'Import "modern-icon-react/styles.css" once at the app root.' }),
  };
  const mobile = mobilePlatforms.find(item => item.id === key);
  if (!mobile) throw new Error("Missing installation data for " + id);
  return { install: mobile.install, setup: mobile.setup, package: mobile.href, guide: SITE_URL + mobileGuidePath(mobile.id) };
}

function example(id: Platform, { name, slug }: IconDef) {
  switch (id) {
    case "react": return `import "modern-icon-react/styles.css";
import { ${name} as ModernGlyph } from "modern-icon-react";

export function IconExample() {
  return <ModernGlyph size={24} />;
}`;
    case "vue": return `<script setup>
import { ${name} as ModernGlyph } from "modern-icon-vue";
</script>
<template><ModernGlyph :size="24" /></template>`;
    case "svelte": return `<script>
  import { ${name} as ModernGlyph } from "modern-icon-svelte";
</script>
<ModernGlyph size={24} />`;
    case "javascript": return `<script type="module">
  import "modern-icon/icons/${slug}";
</script>
<modern-icon name="${slug}"></modern-icon>`;
    case "react-native": return `import { ${name} as ModernGlyph } from "modern-icon-native";

export function IconExample() {
  return <ModernGlyph size={24} />;
}`;
    case "swiftui": return `import SwiftUI
import ModernIcon

struct IconExample: View {
    var body: some View { ModernIcon("${slug}", size: 24) }
}`;
    case "android-compose": return `import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import app.modernicon.ModernIcon

@Composable
fun IconExample() {
    ModernIcon("${slug}", size = 24.dp)
}`;
    case "flutter": return `import 'package:flutter/widgets.dart';
import 'package:modern_icon/modern_icon.dart';

Widget iconExample() => ModernIcon('${slug}', size: 24);`;
  }
}

server.registerTool("search_icons", {
  ...tool("search_icons"), inputSchema: { query: z.string().trim().min(1).max(128), limit },
}, ({ query, limit }) => {
  const hits = searchIcons(query);
  return reply({ total: hits.length, icons: hits.slice(0, limit).map(summary) });
});

server.registerTool("list_icons", {
  ...tool("list_icons"), inputSchema: { offset: z.number().int().nonnegative().default(0), limit },
}, ({ offset, limit }) => reply({ total: ICONS.length, icons: ICONS.slice(offset, offset + limit).map(summary) }));

server.registerTool("get_icon", { ...tool("get_icon"), inputSchema: { name } },
  ({ name }) => lookup(name, icon => ({ ...summary(icon), variants: ["outline", "filled"], platforms: mcpPlatforms })));

server.registerTool("get_svg", {
  ...tool("get_svg"),
  inputSchema: {
    name, variant: z.enum(["outline", "filled"]).default("outline"),
    size: z.number().int().min(1).max(4096).default(24),
    strokeWidth: z.number().min(1).max(2.5).default(DEFAULT_STROKE),
    color: z.string().regex(/^(?:currentColor|#[a-fA-F0-9]{6})$/).default("currentColor"),
  },
}, ({ name, ...options }) => lookup(name, icon => buildSvg(icon, options)));

server.registerTool("get_installation", { ...tool("get_installation"), inputSchema: { platform } },
  ({ platform }) => reply(installation(platform)));

server.registerTool("get_code", { ...tool("get_code"), inputSchema: { name, platform } },
  ({ name, platform }) => lookup(name, icon => ({ ...installation(platform), code: example(platform, icon) })));

server.registerTool("get_documentation", {
  ...tool("get_documentation"), inputSchema: { topic: z.string().trim().min(1).max(64).optional() },
}, ({ topic }) => {
  const sections = guide(SITE_URL);
  if (!topic) return reply(sections.map(({ id, title }) => ({ topic: id, title })));
  const section = sections.find(item => item.id === topic);
  return section ? reply(section) : reply("Unknown topic. Omit topic to list sections.", true);
});

await server.connect(new StdioServerTransport());
