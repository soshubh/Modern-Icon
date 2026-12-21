import { composeUrl, swiftRelease } from "./mobile-guides";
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

type ChangelogSection = {
  id: string;
  title: string;
  entries: ReturnType<typeof history>;
  url?: string;
  linkLabel?: string;
};

export function changelog(): ChangelogSection[] {
  const platforms = [
    { id: "react", title: "React", entries: history("library"), url: "https://www.npmjs.com/package/modern-icon-react?activeTab=versions" },
    { id: "vue", title: "Vue", entries: history("packages/vue"), url: "https://www.npmjs.com/package/modern-icon-vue?activeTab=versions" },
    { id: "svelte", title: "Svelte", entries: history("packages/svelte"), url: "https://www.npmjs.com/package/modern-icon-svelte?activeTab=versions" },
    { id: "javascript", title: "JavaScript", entries: history("packages/web"), url: "https://www.npmjs.com/package/modern-icon?activeTab=versions" },
    { id: "flutter", title: "Flutter", entries: history("native/flutter"), url: "https://pub.dev/packages/modern_icon/versions" },
    { id: "react-native", title: "React Native", entries: history("native/react-native"), url: "https://www.npmjs.com/package/modern-icon-native?activeTab=versions" },
    { id: "swiftui", title: "SwiftUI", entries: history("native/swift"), url: swiftRelease },
    { id: "android-compose", title: "Android Compose", entries: history("native/compose"), url: composeUrl },
  ];

  // Group only unambiguous matches, even after platforms release independently.
  const universal: ReturnType<typeof history> = [];
  for (const note of new Set(platforms[0].entries.flatMap(entry => entry.notes))) {
    const releases = platforms.map(platform => platform.entries.filter(entry => entry.notes.includes(note)));
    if (!releases.every(matches => matches.length === 1)) continue;

    const versions = new Map<string, string[]>();
    releases.forEach(([entry], index) => {
      const names = versions.get(entry.version) ?? [];
      names.push(platforms[index].title);
      versions.set(entry.version, names);
      entry.notes = entry.notes.filter(text => text !== note);
    });
    const version = Array.from(versions, ([number, names]) => names.join(", ") + " " + number).join(" · ");
    const group = universal.find(entry => entry.version === version);
    if (group) group.notes.push(note);
    else universal.push({ version, notes: [note] });
  }

  return [
    ...(universal.length ? [{ id: "universal", title: "Universal", entries: universal }] : []),
    { id: "website", title: "Website", entries: history("src") },
    { id: "mcp", title: "MCP", entries: history("packages/mcp"), url: "https://www.npmjs.com/package/modern-icon-mcp?activeTab=versions" },
    { id: "figma", title: "Figma", entries: history("Modern Icon"), url: "/figma", linkLabel: "View Figma plugin" },
    ...platforms,
  ];
}
