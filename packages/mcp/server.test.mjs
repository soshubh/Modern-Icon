import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ICONS } from "../../src/lib/icons.ts";
import { mcpPlatforms, mcpTools } from "../../src/lib/mcp.ts";

test("local MCP server works over stdio outside the repository", async t => {
  const client = new Client({ name: "modern-icon-test", version: "1.0.0" });
  t.after(() => client.close());
  await client.connect(new StdioClientTransport({
    command: process.execPath, cwd: "/",
    args: [fileURLToPath(new URL("./dist/server.mjs", import.meta.url))],
  }));
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(), Object.keys(mcpTools).sort());
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint));
  async function call(name, args = {}, error = false) {
    const result = await client.callTool({ name, arguments: args });
    const text = result.content[0].text;
    assert.equal(Boolean(result.isError), error, text);
    return error || name === "get_svg" || name === "get_animated_svg" ? text : JSON.parse(text);
  }
  const slugs = [];
  while (slugs.length < ICONS.length) {
    const page = await call("list_icons", { offset: slugs.length, limit: 50 });
    assert.equal(page.total, ICONS.length);
    assert.ok(page.icons.length);
    slugs.push(...page.icons.map(icon => icon.slug));
  }
  assert.deepEqual(slugs, ICONS.map(icon => icon.slug));
  for (const [query, name] of [["haert", "Heart"], ["save for later", "Bookmark"]]) {
    assert.equal((await call("search_icons", { query, limit: 1 })).icons[0].name, name);
    assert.equal((await call("get_icon", { name })).name, name);
  }
  const svg = await call("get_svg", { name: "heart", color: "#C8F560", variant: "filled", size: 32 });
  assert.match(svg, /^<svg .*width="32".*#C8F560/);
  assert.match(client.getInstructions(), /get_interactive_code/);
  for (const icon of ICONS) {
    const motion = await call("get_animation", { name: icon.slug });
    for (const part of [icon.root, ...icon.parts]) {
      for (const frame of part?.click?.match(/mi-[\w-]+/g) ?? []) {
        assert.ok(motion.keyframes.includes("@keyframes " + frame), icon.slug + " " + frame);
      }
    }
  }
  for (const name of ["Heart", "Star", "Bell", "Bookmark"]) {
    const animated = await call("get_animated_svg", { name });
    assert.match(animated, /@keyframes mi-/);
    assert.match(animated, /prefers-reduced-motion/);
    assert.doesNotMatch(animated, /<script|undefined/);
    const { code } = await call("get_interactive_code", { name, platform: "react" });
    assert.ok(code.includes(name + " as Glyph"));
    assert.match(code, /useIconState/);
    assert.match(code, /active=\{active\}/);
  }
  await call("get_animated_svg", { name: "Heart", size: -1 }, true);
  for (const platform of mcpPlatforms) {
    const setup = await call("get_installation", { platform });
    assert.ok(setup.install && setup.guide);
    const result = await call("get_code", { name: "bookmark", platform });
    const toggle = await call("get_interactive_code", { name: "bookmark", platform });
    assert.match(toggle.code, /bookmark/i);
    assert.match(toggle.code, /active/);
    assert.equal(toggle.install, setup.install);
    assert.equal(result.install, setup.install);
    assert.match(result.code, /bookmark/i);
  }
  assert.ok((await call("get_documentation")).some(section => section.topic === "states"));
  assert.equal((await call("get_documentation", { topic: "states" })).id, "states");
  await call("get_icon", { name: "nonexistent_icon" }, true);
  await call("get_svg", { name: "heart", color: '" onload="alert(1)' }, true);
  await call("get_code", { name: "heart", platform: "invalid" }, true);
  await call("list_icons", { limit: 1000 }, true);
});
