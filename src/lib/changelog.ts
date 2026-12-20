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

export function changelog() {
  return [
    { id: "website", title: "Website", entries: history(".") },
    { id: "react", title: "React", entries: history("library"), url: "https://www.npmjs.com/package/modern-icon-react?activeTab=versions" },
    { id: "vue", title: "Vue", entries: history("packages/vue"), url: "https://www.npmjs.com/package/modern-icon-vue?activeTab=versions" },
    { id: "svelte", title: "Svelte", entries: history("packages/svelte"), url: "https://www.npmjs.com/package/modern-icon-svelte?activeTab=versions" },
    { id: "javascript", title: "JavaScript", entries: history("packages/web"), url: "https://www.npmjs.com/package/modern-icon?activeTab=versions" },
    { id: "flutter", title: "Flutter", entries: history("native/flutter"), url: "https://pub.dev/packages/modern_icon/versions" },
    { id: "react-native", title: "React Native", entries: history("native/react-native"), url: "https://www.npmjs.com/package/modern-icon-native?activeTab=versions" },
    { id: "swiftui", title: "SwiftUI", entries: history("native/swift") },
    { id: "android-compose", title: "Android Compose", entries: history("native/compose") },
  ];
}
