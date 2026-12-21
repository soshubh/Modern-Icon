import process from "node:process";
import { build, context } from "esbuild";
import { writeFileSync } from "node:fs";

const ui = {
  entryPoints: ["ui.tsx"], write: false, outfile: "ui.js",
  jsx: "automatic", define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_SITE_URL": "undefined" },
  plugins: [{
    name: "inline-ui",
    setup(builder) {
      builder.onEnd(({ errors, outputFiles }) => {
        if (errors.length) return;
        const file = ext => outputFiles.find(f => f.path.endsWith(ext)).text;
        writeFileSync("ui.html", `<!doctype html><meta charset="utf-8"><style>${file(".css")}</style><div id="root"></div><script>${file(".js").replaceAll("</script", "<\\/script")}</script>`);
      });
    },
  }],
};
for (const options of [{ entryPoints: ["code.ts"], outfile: "code.js" }, ui]) {
  const settings = { bundle: true, target: "es2017", minify: true, ...options };
  if (process.argv.includes("--watch")) await (await context(settings)).watch();
  else await build(settings);
}
