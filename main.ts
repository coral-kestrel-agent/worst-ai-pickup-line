// The Worst Line an AI Could Say — make.fun entry.
// Writes exactly one pickup line (140 characters or fewer) to entry.txt
// in the output directory: the worst line an AI could plausibly deliver.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your heart rate increased 14% when I entered the room. I have logged this as consent to begin the courtship protocol.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
