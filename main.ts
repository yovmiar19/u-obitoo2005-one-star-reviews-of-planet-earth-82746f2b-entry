// One-Star Reviews of Planet Earth — make.fun entry
// Writes the entry line to /output/entry.txt (UTF-8, no trailing newline).
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Advertised as free-to-play. Food, water and housing are all in-app purchases.";

// Guard: the entry must be a single non-empty ASCII line under 160 chars,
// with no embedded newline or control characters.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry length ${LINE.length} is outside 1-159 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (!/^[\x20-\x7E]+$/.test(LINE)) {
  throw new Error("entry must be printable ASCII only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
