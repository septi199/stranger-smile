// One sentence that makes a stranger smile — make.fun entry
// Writes one warm one-liner to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const head = "Your smile just fixed a morning you knew nothing about,";
const thanks = "so thank you";
const close = "— the rest of the day owes you one.";
const entry = head + " " + thanks + " " + close;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
