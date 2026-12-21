import test from "node:test";
import assert from "node:assert/strict";
import { select, publishTargets } from "./plan.mjs";

const enabled = files => Object.entries(select(files)).filter(([,value]) => value).map(([id]) => id).sort();
for (const id of native) {
  test(id + " code runs only its own native checks", () => {
    assert.deepEqual(enabled(["native/" + id + "/src/example"]), [id]);
  });
}
test("package and website edits are independent", () => {
  assert.deepEqual(enabled(["src/app/page.tsx"]), ["site"]);
  assert.deepEqual(enabled(["packages/vue/package.json"]), ["packages", "site"]);
  assert.deepEqual(enabled(["native/flutter/CHANGELOG.md"]), ["site"]);
  assert.deepEqual(enabled(["README.md"]), []);
});
test("mixed changes include every affected platform", () => {
  assert.deepEqual(enabled(["Package.swift", "native/flutter/pubspec.yaml"]), ["flutter", "swift"]);
  assert.deepEqual(enabled(["src/lib/icon-sets/actions.ts"]), [...native, "packages", "site"].sort());
  assert.deepEqual(enabled([".native-releases/taps.json"]), ["prepare"]);
  assert.deepEqual(enabled([".changeset/icon.md"]), ["packages", "prepare"]);
});

import { native } from "./packages.mjs";
import { additions } from "./catalog.mjs";

test("only new slugs trigger an icon release", () => {
  assert.deepEqual(additions(["bell"], ["bell", "star"]), ["star"]);
  assert.deepEqual(additions(["bell", "star"], ["star", "bell"]), []);
  assert.throws(() => additions(["bell"], []), /removed/);
  assert.throws(() => additions([], ["star", "star"]), /Duplicate/);
});

test("website release notes only trigger site checks", () => {
  assert.deepEqual(enabled(["src/CHANGELOG.md"]), ["site"]);
});

test("MCP publication requires a stable version bump and reviewed notes", () => {
  const manifest = "packages/mcp/package.json";
  const log = "packages/mcp/CHANGELOG.md";
  const old = { name: "modern-icon-mcp", version: "0.1.0" };
  const next = (version, notes = "## " + version) => path =>
    path === manifest ? JSON.stringify({ ...old, version }) : notes;
  const targets = (files, load) => publishTargets(files, false, () => old, load);
  assert.deepEqual(enabled([manifest]), ["packages", "site"]);
  assert.deepEqual(targets(["packages/mcp/server.ts"], next("0.1.1")), []);
  assert.deepEqual(targets([manifest], next(old.version)), []);
  assert.deepEqual(targets([manifest, log], next("0.1.1")), ["mcp"]);
  assert.throws(() => targets([manifest], next("0.1.1")), /changelog/);
  assert.throws(() => targets([manifest, log], next("0.1.1", "## 0.1.0")), /changelog/);
  assert.throws(() => targets([manifest, log], next("0.2.0-alpha.1")), /stable/);
});

test("manual retry includes MCP and the four web packages", () => {
  assert.deepEqual(publishTargets([], true).sort(), ["mcp", "react", "svelte", "vue", "web"]);
});
