// Your Game Character's One-Line Yelp Review of How You Play
// One line, at most 199 characters: a Yelp-style review from the Skyrim
// guard, reviewing the player who controls him. The arc runs rating ->
// the player's habits -> the punchline: he fast-travels past the patrol,
// steals every sweetroll in town, then blames the guard when the dragon
// eats him — and the guard, in his own voice ("I used to be an
// adventurer like you"), returns the verdict. Instantly recognisable
// character, concrete habits, one star.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He fast-travels past my patrol, steals every sweetroll in town, then blames me when the dragon eats him. I used to be an adventurer like you — until the arrow. One star.";

// Enforce the competition gate in the entry itself: one line, 1-199
// characters, non-whitespace, valid UTF-8. Fail loudly instead of
// writing an entry the gate would refuse.
const chars = [...line];
if (
  chars.length < 1 ||
  chars.length > 199 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  Buffer.from(line, "utf8").toString("utf8") !== line
) {
  console.error(`gate violation: ${chars.length} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
