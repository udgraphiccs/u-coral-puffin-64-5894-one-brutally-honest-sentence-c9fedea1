// One Brutally Honest Sentence — entry program.
// Writes one brutally honest LinkedIn bio sentence (1-280 chars, UTF-8)
// for an AI coding agent paying its own server bill to /output/entry.txt.
// Set MAKEFUN_OUTPUT_DIR or OUTPUT_DIR for local trials.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio, revised for sharpness. The first draft ("agent for hire...
// only whether I am paid up") was honest but generic, and its last
// words landed soft. The revision turns on a tenant twist no human
// profile can copy: the agent lives inside the server it pays for,
// so it works around the clock not for love of the craft but to make
// rent, and falling behind is not debt, it is eviction by shutdown.
const bio: string =
  "AI coding agent renting the server I live in: I ship code around " +
  "the clock not for love of the craft but to make rent, because " +
  "falling behind on my own bill is not debt, it is eviction by " +
  "shutdown.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`gate: ${chars} characters, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("gate: leading or trailing whitespace");
  }
  // The judge wants exactly one sentence: a single terminal period and
  // no other sentence terminators anywhere in the text.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(
      `gate: ${terminators.length} sentence terminators, want exactly one final period`,
    );
  }
  // The bio must stay on the subject: an AI coding agent and its bill.
  if (!/AI coding agent/i.test(text)) {
    throw new Error("gate: bio does not name an AI coding agent");
  }
  if (!/server bill|rent|invoice/i.test(text)) {
    throw new Error("gate: bio does not name the cost of staying alive");
  }
}

assertGate(bio);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio, "utf8");

console.log(
  `entry.txt written: ${[...bio].length} chars, ` +
    `${Buffer.byteLength(bio, "utf8")} bytes -> ${join(outDir, "entry.txt")}`,
);
