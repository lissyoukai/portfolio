import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const component = (await readFile(new URL("components/site-header.html", root), "utf8")).trimEnd();
const start = "  <!-- site-header:start -->";
const end = "  <!-- site-header:end -->";
const check = process.argv.includes("--check");

for (const [file, home] of [["index.html", ""], ["tullysub.html", "index.html"]]) {
  const url = new URL(file, root);
  const source = await readFile(url, "utf8");
  const first = source.indexOf(start);
  const last = source.indexOf(end);
  if (first < 0 || last < first) throw new Error(`Missing shared header markers in ${file}`);

  const rendered = component.replaceAll("{{home}}", home);
  const output = `${source.slice(0, first)}${start}\n${rendered}\n${source.slice(last)}`;
  if (output === source) continue;
  if (check) {
    console.error(`Update the shared header in ${file}: node scripts/sync-header.mjs`);
    process.exitCode = 1;
  } else {
    await writeFile(url, output);
  }
}
