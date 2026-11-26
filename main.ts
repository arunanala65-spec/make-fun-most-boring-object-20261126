import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Dustpan: collects 95% of what you swept and leaves the last thin line of dirt as a souvenir for the floor.";

if (review.length < 1 || review.length > 200) {
  throw new Error("entry must be 1-200 characters");
}
if (review.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
