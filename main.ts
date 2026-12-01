// One-Star Reviews of Planet Earth — make.fun entry
// Writes the one-line 1-star review to /output/entry.txt
// (UTF-8, no trailing newline). Deterministic: no network,
// no randomness, no clock — same bytes on every run.
//
// Gate-2 revision: the line now opens with the product name
// ("Earth:") so a cold reader can tell at once that this is
// a review of the planet itself, not of a game or a market.
// The joke and its timing are unchanged; the subject anchor
// is the only difference from the gate-1 text.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Earth: advertised as free-to-play. Food, water and housing are all in-app purchases.";

// Guard: the entry must be a single non-empty printable-ASCII
// line of 1-159 characters, with no embedded newline.
if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(
    `entry length ${REVIEW.length} is outside 1-159 characters`,
  );
}
if (REVIEW.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(REVIEW)) {
  throw new Error("entry must be a single line");
}
if (!/^[\x20-\x7E]+$/.test(REVIEW)) {
  throw new Error("entry must be printable ASCII only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} characters to /output/entry.txt`);
