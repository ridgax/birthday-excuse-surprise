// The Funniest One-Line Excuse for Forgetting a Birthday
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "I didn't forget your birthday \u2014 I scheduled your surprise for the exact moment you'd stopped expecting it, which, statistically, is today.";
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) throw new Error("line outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
