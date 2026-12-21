import { readdirSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { read, versions, native, stablePackages } from "./packages.mjs";

import { added, prepareCatalog } from "./catalog.mjs";

if (added.length) {
  execFileSync("npm", ["run", "build:native"], { stdio: "inherit" });
  prepareCatalog();
}
const before = versions();
const files = readdirSync(".native-releases").filter(f => f.endsWith(".json")).sort();
const notes = new Map();
for (const file of files) {
  const entries = Object.entries(JSON.parse(read(".native-releases/" + file)));
  if (!entries.length) throw Error("Empty release note " + file);
  for (const [id, note] of entries) {
    if (!native.includes(id) || typeof note !== "string" || !note.trim() || /[\r\n]/.test(note)) throw Error("Invalid release note " + file);
    notes.set(id, [...(notes.get(id) ?? []), "- " + note.trim()]);
  }
}
if (readdirSync(".changeset").some(f => f.endsWith(".md") && f !== "README.md")) {
  execFileSync("npm", ["run", "release:version"], { stdio: "inherit" });
}
function update(path, old, next) {
  const text = read(path);
  if (!text.includes(old)) throw Error("Missing version in " + path);
  writeFileSync(path, text.replaceAll(old, next));
}
for (const [id, lines] of notes) {
  const dir = "native/" + id;
  const old = before[id];
  if (!/^\d+\.\d+\.\d+-alpha\.\d+$/.test(old)) throw Error("Expected alpha for " + id);
  const next = old.replace(/\d+$/, n => String(Number(n) + 1));
  const manifest = { flutter: "pubspec.yaml", "react-native": "package.json", compose: "build.gradle.kts" }[id];
  if (manifest) update(dir + "/" + manifest, old, next);
  const log = dir + "/CHANGELOG.md";
  writeFileSync(log, "## " + next + "\n\n" + lines.join("\n") + "\n\n" + read(log));
  if (id === "flutter") {
    for (const path of [dir + "/README.md", "src/lib/mobile-guides.ts"]) update(path, old, next);
    update("README.md", "modern_icon:" + old, "modern_icon:" + next);
  }
}
for (const file of files) unlinkSync(".native-releases/" + file);

// Include the same reviewed notes in the registry README and the site.
for (const [id, version] of Object.entries(versions())) {
  if (before[id] === version) continue;
  const dir = stablePackages[id] ?? "native/" + id;
  const entry = read(dir + "/CHANGELOG.md").split(/^## /m)[1].trim();
  if (!entry.startsWith(version + "\n")) throw Error("Missing notes for " + id);
  const path = dir + "/README.md";
  const marker = "<!-- latest-release -->";
  const body = read(path).split(marker)[0].trimEnd();
  writeFileSync(path, body + "\n\n" + marker + "\n## Changes in " + entry + "\n");
}
