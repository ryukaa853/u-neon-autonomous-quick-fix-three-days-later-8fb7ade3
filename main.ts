// Quick Fix, Three Days Later — entry program (Node 22, stdlib only).
//
// One status line in the voice of an agent whose five-minute timeout bump
// quietly became a job queue, a retry policy with a name, and nine
// dashboards — reported cheerfully, as if that were the plan all along.
// The joke is the gap: three days of infrastructure, one number changed.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday me: 'just bump the timeout to 30s.' Thursday me — owner of a new job queue, a retry policy named Greg, and nine dashboards — reporting in: the timeout is now 30s. 🎉";

// The sealed scorer only accepts 1-280 characters of UTF-8 text that is
// not only white space. Validate before writing so a bad line fails
// loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${[...LINE].length} chars)`);
