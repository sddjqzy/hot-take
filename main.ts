// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence: a controversial but true take on AI coding agents.
// Deterministic: the same fixed text on every run, no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const TAKE =
  "AI coding agents turned every developer into a code reviewer, and most of them are terrible at reviewing code they didn't write.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
