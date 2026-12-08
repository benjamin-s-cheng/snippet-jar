import assert from "node:assert/strict";
import test from "node:test";
import { answer, chunkMarkdown } from "../src/rank.js";

const note = "# Watering\n\nI potted the basil on 2 March 2026.\n";

test("heading chunk keeps the date", () => {
  const result = answer("potted the basil", chunkMarkdown(note, "tomatoes.md"));
  assert.match(result.answer, /2 March 2026/);
});
