import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { stablePackages, read } from "./packages.mjs";

const results = {};
for (const id of process.env.TARGETS.split(",")) {
  if (!Object.hasOwn(stablePackages, id)) throw Error("Unknown target");
  try {
    results[id] = await publish(stablePackages[id]);
  } catch (error) {
    console.error("Publish failed for", id, error.message);
    results[id] = "Failed";
    process.exitCode = 1;
  }
  appendFileSync(process.env.GITHUB_OUTPUT, "results=" + JSON.stringify(results) + "\n");
}

async function publish(dir) {
  const { name, version } = JSON.parse(read(dir + "/package.json"));
  const response = await fetch("https://registry.npmjs.org/" + encodeURIComponent(name));
  if (!response.ok) throw Error("Cannot verify existing package " + name + " " + response.status);
  const registry = await response.json();
  if (Object.hasOwn(registry.versions, version)) return "Already on npm";
  const latest = registry["dist-tags"].latest;
  const delta = version.split(".").map((n,i) => Number(n) - Number(latest.split(".")[i])).find(n => n !== 0);
  if (!(delta > 0)) throw Error("Refusing to move latest backwards for " + name);
  // MCP uses the trusted publisher configured for release.yml.
  const env = dir === stablePackages.mcp ? { ...process.env, NODE_AUTH_TOKEN: "" } : process.env;
  execFileSync("npm", ["publish", "./" + dir, "--access", "public", "--ignore-scripts"], { stdio: "inherit", env });
  return "Published";
}
