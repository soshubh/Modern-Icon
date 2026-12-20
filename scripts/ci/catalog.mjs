import { deepStrictEqual, ok } from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { ICONS } from "../../src/lib/icons.ts";
import { native, read, web } from "./packages.mjs";

export const slugs = ICONS.map(icon => icon.slug).sort();
export function additions(previous, current) {
  const old = new Set(previous);
  const next = new Set(current);
  const missing = previous.filter(slug => !next.has(slug));
  ok(!missing.length, "Review removed icons before updating released-icons.json: " + missing.join(", "));
  ok(next.size === current.length, "Duplicate icon slug");
  return current.filter(slug => !old.has(slug));
}
export const added = additions(JSON.parse(read("released-icons.json")), slugs);

export function verifyCatalogs() {
  for (const folder of ["react-native", "flutter/assets", "swift/Sources/ModernIcon", "compose/src/main/assets/modern_icon"]) {
    const data = JSON.parse(read("native/" + folder + "/icons.json"));
    deepStrictEqual(Object.keys(data).sort(), slugs, "Stale native catalog in " + folder);
    for (const slug of slugs) {
      for (const variant of ["outline", "filled"]) ok(data[slug][variant]?.length, folder + " missing " + slug + " " + variant);
    }
  }
  const js = read("native/react-native/index.js");
  const types = read("native/react-native/index.d.ts");
  for (const { name, slug } of ICONS) {
    ok(js.includes(`export const ${name} = createIcon("${slug}");`), name);
    ok(types.includes(`export declare const ${name}:`), name);
  }
  console.log("Verified all four native catalogs and React Native exports:", slugs.length);
}

export function websiteDate(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(now);
}

export function prepareCatalog() {
  verifyCatalogs();
  if (!added.length) return;
  const note = `Add ${added.length} animated icon${added.length === 1 ? "" : "s"} in outline and filled variants, bringing the catalog to ${slugs.length}. New icons include ${added.slice(0, 5).join(", ")}.`;
  const targets = Object.values(web).map(dir => `"${JSON.parse(read(dir + "/package.json")).name}": minor`);
  writeFileSync(".changeset/generated-catalog.md", ["---", ...targets, "---", "", note, ""].join("\n"), { flag: "wx" });
  writeFileSync(".native-releases/generated-catalog.json", JSON.stringify(Object.fromEntries(native.map(id => [id, note]))), { flag: "wx" });
  writeFileSync("released-icons.json", JSON.stringify(slugs, null, 2) + "\n");
  const path = "CHANGELOG.md";
  const date = websiteDate();
  const log = read(path);
  const header = "## " + date;
  const entry = header + "\n\n- " + note;
  writeFileSync(path, log.includes(header) ? log.replace(header, entry) : log.replace(/^## /m, entry + "\n\n## "));
}
if (import.meta.main) verifyCatalogs();
