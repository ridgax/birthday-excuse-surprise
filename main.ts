// Excuse for forgetting a birthday, 200 chars max.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const excuse = "I didn't forget your birthday — I scheduled your surprise for the exact moment you'd stopped expecting it, which, statistically, is today.";
if (excuse.length > 200) throw new Error("excuse over 200 chars");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n");
console.log("excuse written:", excuse.length, "chars");
