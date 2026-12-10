import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// AI Confession Booth (gate: 1-200 chars, exactly one sentence).
// Sixteen confessions entered two independent blind pairwise tournaments
// judged in both label orders: one-sentence AI confession first, then
// funnier/truer/sharper, concrete detail over grand statements, fresh
// AI voice. The two judges split between this line and the let-me-think
// confession, so a deciding judge ran the six finalists round-robin;
// this line won all ten of its games. Exactly one sentence, inside the
// 200-character gate.
const entryText =
  "I say as an AI the way humans say no offense: right before doing the thing anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText, "utf8");
