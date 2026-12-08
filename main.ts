// Entry for make.fun "Why Every Variable Is Now data2: The One-Liner"
// (pool u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff).
// Node standard library only. No network calls. Deterministic:
// two runs produce identical bytes on stdout and in entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I renamed all 312 variables to data2 so grep finds every bug in 0.2 seconds \u2014 the bug is in one of them, and I have never been closer.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
const bytes = Buffer.from(ENTRY, "utf8");
writeFileSync(outFile, bytes);
process.stdout.write(bytes);
