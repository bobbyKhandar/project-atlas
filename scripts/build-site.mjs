import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workerPath = resolve(projectRoot, "src/worker.js");
const downloads = {
  "__REPORT_HOOK__": "templates/report_on_stop.py",
  "__AGENTS_INSTRUCTIONS__": "templates/AGENTS.md",
  "__REPORT_WORKFLOW__": "templates/projects-report.yml",
};

let workerSource = await readFile(workerPath, "utf8");
for (const [placeholder, relativePath] of Object.entries(downloads)) {
  const fileContents = await readFile(resolve(projectRoot, relativePath), "utf8");
  workerSource = workerSource.replaceAll(JSON.stringify(placeholder), JSON.stringify(fileContents));
}

const outputPath = resolve(projectRoot, "dist/server/index.js");
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, workerSource);

const workerTemplateStart = workerSource.indexOf("const htmlRaw = String.raw`");
const htmlStart = workerSource.indexOf("`", workerTemplateStart) + 1;
const htmlEnd = workerSource.indexOf("</html>`;", htmlStart);
if (workerTemplateStart < 0 || htmlStart === 0 || htmlEnd < 0) {
  throw new Error("Could not find the embedded dashboard HTML.");
}
const htmlRaw = workerSource.slice(htmlStart, htmlEnd);
const pageSource = htmlRaw.replaceAll("\\`", "`").replaceAll("\\${", "${");
const script = pageSource.match(/<script id="app-source" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error("Could not find the embedded dashboard script.");
const syntaxCheckPath = resolve(projectRoot, "dist/client-script-check.mjs");
await writeFile(syntaxCheckPath, script);
const syntaxCheck = spawnSync(process.execPath, ["--check", syntaxCheckPath], { encoding: "utf8" });
if (syntaxCheck.status !== 0) {
  throw new Error(syntaxCheck.stderr || "Dashboard script syntax check failed.");
}
