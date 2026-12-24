// Santa's backup reindeer: on call 364 days, surprised every Christmas Eve.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Standby Steve: 364 days on call, one carrot packed, and still somehow surprised every December 24th.";

if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`line is ${line.length} chars, gate is 1-160`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? (existsSync("/output") ? "/output" : "./output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
