// Your Houseplant's One-Line Review of You: a performance review in
// the plant's own voice. Revised for comic timing: three parallel
// charges (watering for guests, TV instead of sun, the lean mocked
// as "dramatic"), then the root pun as the closing verdict.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Two stars: waters me only for guests, turns me toward the TV instead of the sun, calls my lean for light 'dramatic.' Would not root here again.";

const chars = [...line].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
