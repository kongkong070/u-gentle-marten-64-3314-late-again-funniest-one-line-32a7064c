// Late Again: Funniest One-Line Excuse
// Writes a single one-line excuse (under 160 characters) to entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";

// The excuse: a premise the rest of the field is unlikely to use —
// a neighbour's parrot that learned the alarm tone — delivered deadpan,
// like something you would actually say to a boss.
const EXCUSE =
  "Sorry I'm late \u2014 my neighbour's parrot learned my alarm sound and has been snoozing it since 6am.";

function validate(line: string): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 159
  // characters, not only white space, and a single line.
  if (line.length < 1 || line.length > 159) {
    throw new Error(`Entry must be 1-159 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
}

function clearOutputChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

validate(EXCUSE);
clearOutputChildren(OUTPUT_DIR);
writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${join(OUTPUT_DIR, ENTRY_FILE)}`);
console.log(EXCUSE);
