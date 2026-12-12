import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER =
  "Hey. It stings. You didn't lose money - you paid tuition, the expensive kind. " +
  "One rule: never risk what you can watch burn and still sleep. " +
  "The rest is noise. You're not dumb, just early. Go again.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (LETTER.length < 1 || LETTER.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LETTER.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LETTER, "utf8");

console.log(`wrote ${LETTER.length} characters to ${outPath}`);
console.log(LETTER);