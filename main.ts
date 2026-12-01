// PAPER TRAIL — Pitch a Game in One Line
// Writes a single 140-character-max game pitch to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "PAPER TRAIL: You play a detective who can only move by folding the crime scene — every fold hides a clue, every crease a lie.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
