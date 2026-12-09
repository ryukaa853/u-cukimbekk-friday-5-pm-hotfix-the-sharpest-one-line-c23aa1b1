// Friday 5 PM Hotfix: the sharpest one-line commit message.
// Writes exactly one line — the git commit subject for a Friday 5 PM
// production hotfix — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix(auth): revert 16:59 deploy; login is back, weekend saved";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
// not only white space, and exactly one line.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry line must be 1-100 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-char entry to ${join(outDir, "entry.txt")}`);
