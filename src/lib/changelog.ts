import { composeUrl, swiftRelease, swiftVersion } from "./mobile-guides";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Entry = { version: string; notes: string[]; heading?: string };

// Record confirmed registry dates (UTC) separately from version preparation.
const published: Record<string, Record<string, string>> = {
  react: { "0.5.0": "2026-12-24" },
  vue: { "0.5.0": "2026-12-24" },
  svelte: { "0.5.0": "2026-12-24" },
  javascript: { "0.5.0": "2026-12-24" },
  flutter: { "0.3.0-alpha.4": "2026-12-24" },
  "react-native": { "0.3.0-alpha.6": "2026-12-24" },
  "android-compose": { "0.3.0-alpha.3": "2026-12-24" },
  mcp: { "0.3.0": "2026-12-24" },
};

function history(folder: string): Entry[] {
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

export function swiftAvailability(entries = history("native/swift")) {
  const newest = entries[0]?.version;
  return newest && newest !== swiftVersion
    ? `SwiftUI ${newest} is awaiting a Git tag. For now, use ${swiftVersion} in Xcode.`
    : "";
}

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

  // Coordinated releases can have different notes on each platform.
  // Pin the versions together so later independent releases stay separate.
  const coordinated = [
    {
      heading: "Motion and interaction improvements · 2026-12-22",
      versions: {
        react: "0.4.1", vue: "0.4.1", svelte: "0.4.1", javascript: "0.4.1",
        flutter: "0.3.0-alpha.3", "react-native": "0.3.0-alpha.5",
        swiftui: "0.3.0-alpha.2", "android-compose": "0.3.0-alpha.2",
      } as Record<string, string>,
      notes: [
        "All 203 web icons now share updated press and release timing and a gentle rebound on selection. Reduced motion preferences are respected.",
        "On the web, fills expand or sweep into place at different speeds. Multi-part icons reveal their layers in sequence and reverse the order when deselected.",
        "Seven icons received additional refinements across web and native platforms. Search has a refined lens and Bookmark is wider for more consistent visual weight.",
        "Chat dots move in sequence, the two Copy sheets separate and settle, and the Home door responds as the house lands.",
        "Bookmark settles into place, Folder tilts open and Play moves forward.",
      ],
    },
  ];

  const swift = platforms.find(platform => platform.id === "swiftui")!;
  const confirmed = swift.entries.findIndex(entry => entry.version === swiftVersion);
  const pending = new Set(swift.entries.slice(0, Math.max(0, confirmed)).map(entry => entry.version));

  function versionList(entries: Entry[]) {
    const versions = new Map<string, string[]>();
    entries.forEach(({ version }, index) => {
      const platform = platforms[index];
      const label = platform === swift && pending.has(version) ? version + " (pending)" : version;
      const names = versions.get(label) ?? [];
      names.push(platform.title);
      versions.set(label, names);
    });
    return Array.from(versions, ([number, names]) => names.join(", ") + " " + number).join(" · ");
  }

  const universal: Entry[] = [];
  // Follow React release order, including future catalog updates with identical notes.
  for (const release of platforms[0].entries) {
    for (const update of coordinated.filter(item => item.versions.react === release.version)) {
      const entries = platforms.map(platform => {
        const entry = platform.entries.find(item => item.version === update.versions[platform.id]);
        if (!entry) throw Error("Missing coordinated release for " + platform.title);
        return entry;
      });
      universal.push({ heading: update.heading, version: versionList(entries), notes: [...update.notes] });
    }
    for (const note of new Set(release.notes)) {
      const matches = platforms.map(platform => platform.entries.filter(entry => entry.notes.includes(note)));
      if (!matches.every(entries => entries.length === 1)) continue;
      const entries = matches.map(([entry]) => entry);
      const version = versionList(entries);
      for (const entry of entries) entry.notes = entry.notes.filter(text => text !== note);
      const group = universal.find(entry => entry.version === version);
      if (group) group.notes.push(note);
      else {
        const heading = release.version === "0.5.0"
          ? "323 new animated icons · " + published.react[release.version]
          : undefined;
        universal.push({ heading, version, notes: [note] });
      }
    }
  }
  const availability = swiftAvailability(swift.entries);
  for (const entry of swift.entries) {
    if (pending.has(entry.version)) entry.version += " (pending)";
    if (entry.version === swiftVersion && !entry.notes.length) {
      entry.notes.push("Available in Xcode through Swift Package Manager. See Universal for the shared catalog changes.");
    }
  }

  if (availability) swift.entries[0].notes.push(availability);

  const mcp = history("packages/mcp");
  for (const { id, entries } of [...platforms, { id: "mcp", entries: mcp }]) {
    for (const entry of entries) {
      const date = published[id]?.[entry.version];
      if (!date) continue;
      entry.heading = entry.version + " · Published " + date;
      if (!entry.notes.length) entry.notes.push("See Universal for the shared catalog changes.");
    }
  }

  return [
    ...(universal.length ? [{ id: "universal", title: "Universal", entries: universal }] : []),
    { id: "website", title: "Website", entries: history("src") },
    { id: "mcp", title: "MCP", entries: mcp, url: "https://www.npmjs.com/package/modern-icon-mcp?activeTab=versions" },
    { id: "figma", title: "Figma", entries: history("Modern Icon"), url: "/figma", linkLabel: "View Figma plugin" },
    ...platforms,
  ];
}
