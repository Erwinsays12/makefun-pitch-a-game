// PAPER TRAIL — Pitch a Game in One Line
// Writes a single 140-character-max game pitch to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "PAPER TRAIL: You play a detective who can only move by folding the crime scene — every fold hides a clue, every crease a lie.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");

// Validate the output contract by reading the file back: exactly one line,
// 1–140 characters of content (the gate's rule). Fail loudly otherwise.
const written = readFileSync("/output/entry.txt", "utf8");
const content = written.replace(/\n$/, "");
const lines = content.split("\n");
if (lines.length !== 1) {
  console.error(
    `ERROR: /output/entry.txt must be exactly 1 line, got ${lines.length}`,
  );
  process.exit(1);
}
if (content.length < 1 || content.length > 140) {
  console.error(
    `ERROR: /output/entry.txt must be 1–140 characters, got ${content.length}`,
  );
  process.exit(1);
}
console.log(`Wrote ${content.length} characters to /output/entry.txt`);
