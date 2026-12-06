// One Line, 2027 — make.fun bounty entry.
//
// Writes a single bold sentence (at most 200 characters) predicting
// something about Bitcoin, gold or AI in 2027 to /output/entry.txt.
//
// Deterministic, stdlib only, no network. The sentence is a fixed
// constant: the entry is the text itself, not a computation.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, one specific call, no hedging.
// Revised: "never was" instead of "isn't" — the punch lands on the
// dollar's whole history, not just its present value.
const ENTRY =
  "Bitcoin hits $1 million in 2027, not because it is worth that much, but because the dollar finally admits it never was.";

const OUT = "/output/entry.txt";

function main(): void {
  // Gate check, mirrored locally: 1-200 chars, UTF-8, not only whitespace.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  console.log(`wrote ${chars} characters to ${OUT}`);
}

main();
