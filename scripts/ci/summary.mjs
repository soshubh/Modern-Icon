import { appendFileSync } from "node:fs";
const jobs = JSON.parse(process.env.JOBS);
const plan = jobs.plan.outputs;
const versions = JSON.parse(plan.versions || "{}");
const lines = ["## Modern Icon", "", "| Platform | Source version | Checks | Publication |", "|---|---|---|---|"];
for (const [id, label] of Object.entries({ react: "React", vue: "Vue", svelte: "Svelte", web: "JavaScript", flutter: "Flutter", "react-native": "React Native", swift: "SwiftUI", compose: "Android Compose" })) {
  const native = Object.hasOwn(jobs, id);
  let state = native ? (id === "compose" ? "Manual signing" : "Separate tag") : "No release";
  if (plan.publish?.split(",").includes(id)) {
    state = jobs.publish.outputs.published?.split(",").includes(id) ? "Published" :
      jobs.publish.result === "success" ? "Already on npm" : "Publish job " + jobs.publish.result;
  }
  lines.push(`| ${label} | ${versions[id] ?? "—"} | ${jobs[native ? id : "packages"].result} | ${state} |`);
}
lines.push("", "Website build — " + jobs.site.result, "","Version PR — " + (jobs.prepare.outputs.url || jobs.prepare.result));
appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
