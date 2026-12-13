import { mkdirSync, writeFileSync } from "node:fs";

// Funnier with a concrete late-night impulse buy and the wallet begging
// for a day off — specific beats generic subscription jokes.
const line =
  "★☆☆☆☆ Would not recommend this owner: 2 a.m. he bought a $89 neck massager 'for posture,' then cried paying rent. I need weekends off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
