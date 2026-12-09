import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  // One sentence, 24 words: a named 3 a.m. laundromat anecdote as proof of humanity.
  "Maya, at 3 a.m. in the laundromat I sneezed so hard my sock flew into a stranger's dryer and I waved goodbye to it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const normalizedEntry = entry.trim();
if (normalizedEntry.length === 0) {
  throw new Error("entry must not be empty");
}
writeFileSync(join(outDir, "entry.txt"), normalizedEntry, "utf8");
console.log(`Wrote entry.txt (${normalizedEntry.length} chars) to ${outDir}`);
