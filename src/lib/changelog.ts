import { readFileSync } from "node:fs";
import { join } from "node:path";

function history(folder: string) {
  return readFileSync(join(process.cwd(), folder, "CHANGELOG.md"), "utf8")
    .split(/^## /m).slice(1).map(block => {
      const [version, ...lines] = block.trim().split("\n");
      const notes = lines.map(line => line.trim())
        .filter(line => line && !line.startsWith("### "))
        .map(line => line.replace(/^- (?:[a-f0-9]{7,40}: )?/, "").replaceAll("`", ""));
      return { version, notes };
    });
}

function webHistory() {
  const groups = new Map<string, { names: string[]; entries: ReturnType<typeof history> }>();
  for (const [name, folder] of [["React", "library"], ["Vue", "packages/vue"], ["Svelte", "packages/svelte"], ["JavaScript", "packages/web"]]) {
    const entries = history(folder);
    const key = JSON.stringify(entries);
    const group = groups.get(key) ?? { names: [], entries };
    group.names.push(name);
    groups.set(key, group);
  }
  return Array.from(groups.values()).flatMap(({ names, entries }) =>
    entries.map(entry => ({ ...entry, version: names.join(" · ") + " — " + entry.version })));
}

export function changelog() {
  return [
    { id: "website", title: "Website", entries: history(".") },
    { id: "web", title: "Web packages", entries: webHistory() },
    { id: "flutter", title: "Flutter", entries: history("native/flutter"), url: "https://pub.dev/packages/modern_icon/versions" },
    { id: "react-native", title: "React Native", entries: history("native/react-native"), url: "https://www.npmjs.com/package/modern-icon-native?activeTab=versions" },
    { id: "swiftui", title: "SwiftUI", entries: history("native/swift") },
    { id: "android-compose", title: "Android Compose", entries: history("native/compose") },
  ];
}
