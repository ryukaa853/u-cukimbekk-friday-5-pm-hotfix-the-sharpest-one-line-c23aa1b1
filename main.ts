// Friday 5 PM Hotfix: the sharpest one-line commit message.
// Writes exactly one line — the git commit subject for a Friday 5 PM
// production hotfix — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. Deterministic: no network, no clock, no randomness.
//
// The line is written for the judge's brief, sharpness first:
//  1. It must read as a genuine Friday 5 PM production hotfix commit line,
//     not a slogan or headline.
//  2. Sharpness: fewest hard words, naming what broke and that it is fixed,
//     so a tired engineer glancing at the log knows at once.
//  3. Plausibility: it could sit in a real shared history and follows the
//     conventions of a commit subject line (scope, imperative, no filler).
//  4. Wit drawn from the situation itself — the late hour, the broken deploy,
//     the weekend about to start — not a pun bolted on.
//  5. Restraint: no ticket noise, no explaining, no exclamation marks.
// The 16:59 deploy is the breakage (one minute before 5 PM on a Friday);
// reverting it is the fix; "login is back, weekend saved" is the payoff,
// and the weekend is the hour's own joke.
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
