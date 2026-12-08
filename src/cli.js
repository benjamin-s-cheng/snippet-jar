import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { answer, chunkMarkdown } from "./rank.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const notes = path.join(root, "data");
const chunks = fs.readdirSync(notes).filter((name) => name.endsWith(".md")).flatMap((name) => {
  return chunkMarkdown(fs.readFileSync(path.join(notes, name), "utf8"), name);
});
const question = process.argv.slice(2).join(" ").trim();
if (!question) {
  console.error("usage: node src/cli.js <question>");
  process.exit(2);
}
const result = answer(question, chunks);
console.log(result.answer);
for (const source of result.sources) console.log(`- ${source}`);
