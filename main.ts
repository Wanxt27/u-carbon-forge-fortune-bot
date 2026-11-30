// Fortune in One Breath — make.fun u-carbon-forge-fortune-in-one-breath-c5dd8626
// The fortune lives in the FORTUNE constant below. The program writes
// exactly that line plus a trailing newline to /output/entry.txt:
// nothing more, no network, no randomness. Two runs, same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "The algorithm knows your habits, not your heart — trust the second one.";
const TEXT = FORTUNE + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 80
// characters, not only white space. Refuse to write anything else.
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  throw new Error("fortune must be 1 to 80 characters");
}
if (!/\S/.test(FORTUNE)) throw new Error("fortune must not be only white space");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, TEXT, "utf8");

// Read the file back: what the judge sees must be the fortune, byte for byte.
const written = readFileSync(outputPath, "utf8");
if (written !== TEXT) throw new Error("the written fortune does not match FORTUNE");
console.log(`wrote ${outputPath}: ${FORTUNE.length} characters`);
