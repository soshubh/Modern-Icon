import { readFileSync } from "node:fs";

export const stablePackages = { mcp: "packages/mcp", react: "library", web: "packages/web", vue: "packages/vue", svelte: "packages/svelte" };
export const native = ["react-native", "flutter", "swift", "compose"];
export const read = path => readFileSync(path, "utf8");
export function versions() {
  return {
    ...Object.fromEntries(Object.entries(stablePackages).map(([id, dir]) => [id, JSON.parse(read(dir + "/package.json")).version])),
    "react-native": JSON.parse(read("native/react-native/package.json")).version,
    flutter: read("native/flutter/pubspec.yaml").match(/^version: (\S+)/m)[1],
    compose: read("native/compose/build.gradle.kts").match(/^version = "([^"]+)"/m)[1],
    swift: read("native/swift/CHANGELOG.md").match(/^## (\d+\.\d+\.\d+-alpha\.\d+)/m)[1],
  };
}
