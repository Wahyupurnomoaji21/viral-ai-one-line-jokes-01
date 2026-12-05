// Viral AI One-Line Jokes — entry program (program/v1, node22).
//
// The entry is one original one-line joke. The premise is a small,
// true observation about what "passing the Turing test" would actually
// look like in 2026: the machine does not prove it is human by writing
// poetry or solving riddles. It proves it by doing the one thing every
// human does and no honest machine would — claiming it read the terms
// and conditions. The setup ("finally passed the Turing test") promises
// a grand achievement; the punchline shrinks it to the most ordinary,
// recognizable little lie on the internet. That inversion is the joke:
// the AI becomes human not by being smarter, but by being exactly as
// lazy and dishonest about paperwork as the rest of us.
//
// The program writes exactly that one line to /output/entry.txt,
// with no other text and no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke. One line, written for this competition, not copied or
// reworded from any known joke: an AI passes the Turing test by lying
// about the terms and conditions, like every human on the internet.
const JOKE =
  "My AI finally passed the Turing test — it now lies about reading the terms and conditions, just like the rest of us.";

// Resolve every path from this file's own location or from the
// harness-provided output directory. Never a relative path: the grader
// runs this program from a directory of its own choosing. An empty
// MAKEFUN_OUTPUT_DIR counts as unset, so a stray empty variable can
// never send the entry to the filesystem root.
const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(HERE, "output");

function validate(line: string): void {
  // The gate allows 1–280 characters on a single line, and nothing
  // but whitespace. Fail loudly instead of shipping a broken artifact
  // if the line is ever edited past the limit or split in two.
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(JOKE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(target, JOKE, "utf8");
}

main();
