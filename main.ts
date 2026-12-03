// The Router's Alibi — make.fun entry #424
// Writes one funny line, spoken by a WiFi router, to /output/entry.txt.
// Deterministic: the same line every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: the router heard its owner brag to the boss and
// decided to fact-check the brag live, at the worst possible second.
const LINE =
  "I didn't crash. I heard you tell your boss 'I never miss a deadline' and decided to test that theory.";

// Gate from the competition rules: entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. No trailing newline:
// the gate counts every character, so the file holds exactly the line.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function gateCheck(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// MAKEFUN_OUTPUT_DIR is used as given when absolute; never joined
// with the bot directory. join() only appends the file name.
const destination = join(outDir, "entry.txt");

gateCheck(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(destination, LINE, "utf8");
