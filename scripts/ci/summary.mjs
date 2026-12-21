import { appendFileSync } from "node:fs";
const jobs = JSON.parse(process.env.JOBS);
const plan = jobs.plan.outputs;
const versions = JSON.parse(plan.versions || "{}");
const lines = ["## Modern Icon", "", "| Platform | Source version | Checks | Publication |", "|---|---|---|---|"];
for (const [id, label] of Object.entries({ react: "React", vue: "Vue", svelte: "Svelte", web: "JavaScript", mcp: "MCP server", flutter: "Flutter", "react-native": "React Native", swift: "SwiftUI", compose: "Android Compose" })) {
  const native = Object.hasOwn(jobs, id);
  const release = jobs["release-" + id];
  let state = "No release";
  if (native) {
    state = release.outputs.state || "Release " + release.result;
  } else if (plan.publish?.split(",").includes(id)) {
    state = JSON.parse(jobs.publish.outputs.results || "{}")[id] || "Publish job " + jobs.publish.result;
  }
  lines.push(`| ${label} | ${versions[id] ?? "—"} | ${jobs[native ? id : "packages"].result} | ${state} |`);
}
lines.push("", "Website build — " + jobs.site.result, "","Version PR — " + (jobs.prepare.outputs.url || jobs.prepare.result));
appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
