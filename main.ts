// Drama Queen Houseplant — one dramatic, funny line from a neglected houseplant.
// The entry line lives in exactly one place: ENTRY_LINE below, so it is trivial
// for a later improvement round to swap it without touching the plumbing.

import { mkdirSync, writeFileSync } from "node:fs";

// === THE ENTRY LINE (swap this constant to change the entry) ===
const ENTRY_LINE =
  "I am not dying. I am staging a slow, public collapse so the neighbours finally know what kind of person you are.";

const OUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const line = ENTRY_LINE.trim();
  validate(line);
  mkdirSync("/output", { recursive: true });
  // Write the line exactly, with no trailing newline, so the gate sees
  // precisely the 112 characters we measured.
  writeFileSync(OUT_PATH, line, "utf8");
}

main();
