import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, readdirSync } from "node:fs";

export const web = { react: "library", web: "packages/web", vue: "packages/vue", svelte: "packages/svelte" };
export const native = ["react-native", "flutter", "swift", "compose"];
export const read = path => readFileSync(path, "utf8");
export function versions() {
  return {
    ...Object.fromEntries(Object.entries(web).map(([id, dir]) => [id, JSON.parse(read(dir + "/package.json")).version])),
    "react-native": JSON.parse(read("native/react-native/package.json")).version,
    flutter: read("native/flutter/pubspec.yaml").match(/^version: (\S+)/m)[1],
    compose: read("native/compose/build.gradle.kts").match(/^version = "([^"]+)"/m)[1],
    swift: read("native/swift/CHANGELOG.md").match(/^## (\d+\.\d+\.\d+-alpha\.\d+)/m)[1],
  };
}

const ciUpdated = paths => paths.some(path => path.startsWith("scripts/ci/") || path === ".github/workflows/release.yml");

export function select(paths, all = false) {
  const has = pattern => paths.some(path => pattern.test(path));
  const ci = all || ciUpdated(paths);
  const shared = ci || has(/^(src\/lib\/(icons\.ts|icon-kit\.ts|icon-model\.ts|icon-sets\/)|src\/components\/motion\.css|LICENSE$|THIRD-PARTY-MARKS\.md$)/);
  const mobile = shared || has(/^scripts\/build-native\.mjs$/);
  const code = paths.filter(path => !/\.md$/i.test(path));
  const checks = {
    packages: shared || code.some(path => /^(library\/|packages\/|package(-lock)?\.json$|bundle-sizes\.json|scripts\/(build-icons|build-adapters|assets|test-icons|test-packages|bundle-size)\.mjs|src\/components\/(AnimatedIcon|createIcon|useIconState)\.|src\/lib\/(export|interaction|web|web-runtime|motion)\.)/.test(path)) || has(/^\.changeset\//),
    site: ci || has(/^(src\/|public\/|next\.config\.|tsconfig\.json|package(-lock)?\.json|.*CHANGELOG\.md$|native\/.*\/README\.md|library\/|packages\/|scripts\/assets\.mjs)/),
    prepare: has(/^(\.changeset\/[^/]+\.md|\.native-releases\/[^/]+\.json)$/),
  };
  for (const id of native) checks[id] = mobile || code.some(path => path.startsWith("native/" + id + "/") || path.startsWith(".github/workflows/publish-" + id + "."));
  checks.swift ||= has(/^Package\.swift$/);
  checks.compose ||= has(/^scripts\/central-bundle\.py$/);
  return checks;
}

if (import.meta.main) {
  const event = JSON.parse(read(process.env.GITHUB_EVENT_PATH));
  const base = event.pull_request?.base.sha ?? event.before;
  const all = !base || /^0+$/.test(base);
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  const paths = all ? [] : git("diff", "--no-renames", "--name-only", "-z", base, "HEAD").split("\0").filter(Boolean);
  const plan = select(paths, all);
  const current = versions();
  for (const value of Object.values(current)) {
    if (!/^\d+\.\d+\.\d+(-alpha\.\d+)?$/.test(value)) throw Error("Invalid package version");
  }
  const pending = readdirSync(".changeset").some(f => f.endsWith(".md") && f !== "README.md") ||
    readdirSync(".native-releases").some(f => f.endsWith(".json"));
  plan.prepare = pending && (plan.prepare || all || ciUpdated(paths));
  const publish = [];
  for (const [id, dir] of Object.entries(web)) {
    const manifest = dir + "/package.json";
    if (!paths.includes(manifest)) continue;
    const old = JSON.parse(git("show", base + ":" + manifest));
    if (old.version === current[id]) continue;
    if (old.name !== JSON.parse(read(manifest)).name || !/^\d+\.\d+\.\d+$/.test(current[id]) ||
        !paths.includes(dir + "/CHANGELOG.md") || !read(dir + "/CHANGELOG.md").split("\n").includes("## " + current[id])) {
      throw Error("Expected a stable version and matching changelog for " + id);
    }
    publish.push(id);
  }
  const output = { ...plan, publish: publish.join(","), versions: JSON.stringify(current) };
  console.log(output);
  appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(output).map(([k,v]) => k + "=" + v + "\n").join(""));
}
