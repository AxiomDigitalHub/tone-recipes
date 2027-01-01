/**
 * Builds the private Sunday set page: one HTML file with the engine, the house
 * rig, and the song list inside it.
 *
 *   bun run scripts/build-sunday-set-page.ts out/index.html
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import ts from "typescript";
import { generateHelixPreset } from "../src/lib/helix/generate-hlx";
import { houseRig } from "../src/lib/helix/sunday-set/rig";
import { KNOWN_SONGS } from "../src/lib/helix/sunday-set/songs";

const out = process.argv[2];
if (!out) throw new Error("Say where to write the page, such as out/index.html");
const here = (p: string) => join(__dirname, p);

const engine = ts
  .transpileModule(readFileSync(here("../src/lib/helix/sunday-set/engine.ts"), "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  })
  .outputText.replace(/^export /gm, "");
const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const page = readFileSync(here("sunday-set-page.template.html"), "utf8")
  .replace("/*ENGINE*/", () => engine)
  .replace("/*HOUSE*/null", () => json(JSON.parse(generateHelixPreset(houseRig, "Sunday rig"))))
  .replace("/*KNOWN*/null", () => json(KNOWN_SONGS));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, page);
console.log(`Wrote ${out} (${Math.round(page.length / 1024)} KB)`);
