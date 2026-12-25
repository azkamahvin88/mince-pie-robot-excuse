import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You said Christmas is for sharing with everyone in the house; six Christmases here and never offered one, so, sorry, I accepted on my own behalf.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
