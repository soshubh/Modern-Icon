import { execFileSync } from "node:child_process";
import { copyFileSync } from "node:fs";

const destination = process.argv[2] ?? "public";
if (destination === "public") copyFileSync("library/dist/web.js", "public/modern-icon.js");
execFileSync("npm", ["pack", "./library", "./packages/web", "./packages/vue", "./packages/svelte",
  "--ignore-scripts", "--pack-destination", destination, "--silent"], { stdio: "inherit" });
