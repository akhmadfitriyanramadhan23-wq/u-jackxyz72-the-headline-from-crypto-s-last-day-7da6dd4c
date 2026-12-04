// The Headline From Crypto's Last Day.
// main.ts writes the newspaper headline from crypto's last day (one line,
// 188 characters) to /output/entry.txt. Node 22 stdlib only; deterministic;
// no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BITCOIN CLOSES AT $0.00 AFTER 17 YEARS: SATOSHI'S 1.1 MILLION COINS NOW WORTH EXACTLY $0.00, COINBASE GOES DARK, AND A 34-YEAR-OLD IN CLEVELAND STILL REFRESHES THE DEAD CHART EVERY MORNING";

const MAX_CHARS = 200;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
