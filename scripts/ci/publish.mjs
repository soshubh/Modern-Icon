import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { web, read } from "./packages.mjs";

const published = [];
for (const id of process.env.TARGETS.split(",")) {
  if (!Object.hasOwn(web, id)) throw Error("Unknown target");
  const dir = web[id];
  const { name, version } = JSON.parse(read(dir + "/package.json"));
  const response = await fetch("https://registry.npmjs.org/" + encodeURIComponent(name));
  if (!response.ok) throw Error("Cannot verify existing package " + name + " " + response.status);
  const registry = await response.json();
  if (Object.hasOwn(registry.versions, version)) continue;
  const latest = registry["dist-tags"].latest;
  const delta = version.split(".").map((n,i) => Number(n) - Number(latest.split(".")[i])).find(n => n !== 0);
  if (!(delta > 0)) throw Error("Refusing to move latest backwards for " + name);
  execFileSync("npm", ["publish", "./" + dir, "--access", "public", "--ignore-scripts"], { stdio: "inherit" });
  published.push(id);
  appendFileSync(process.env.GITHUB_OUTPUT, "published=" + published.join(",") + "\n");
}
