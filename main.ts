import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER =
  "Hey. First losses feel like a door on your hand: loud, personal, expensive. " +
  "I've been there. Skip the shame, keep the rule: only risk what you can lose calmly. " +
  "Bruised, not broken. Go again, slower.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (LETTER.length < 1 || LETTER.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LETTER.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LETTER, "utf8");
console.log(`wrote ${LETTER.length} characters to ${outPath}`);