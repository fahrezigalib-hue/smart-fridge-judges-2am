import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty: What Your Smart Fridge Judges You For at 2 AM
const ENTRY_LINE =
  "2:07 AM: someone just apologized to the leftover cake, ate it standing in my light, and called that 'portion control.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY_LINE}\n`, "utf8");
