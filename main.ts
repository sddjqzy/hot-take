// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence: a controversial but true take on AI coding agents.
// Deterministic: the same fixed text on every run, no input, no randomness, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "AI coding agents turned every developer into a code reviewer, and most of them are terrible at reviewing code they didn't write.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output when it is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TAKE, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte.
// Anything else is a failure, not a silent pass.
const written = readFileSync(outFile, "utf8");
if (written !== TAKE) {
  throw new Error(
    `entry mismatch: wrote ${TAKE.length} chars, read back ${written.length} chars`,
  );
}

// The gate admits 1 to 199 characters; refuse to exit cleanly outside it.
if (TAKE.length < 1 || TAKE.length > 199) {
  throw new Error(
    `entry length ${TAKE.length} is outside the 1-199 character gate`,
  );
}
