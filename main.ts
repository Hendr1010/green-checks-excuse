// Green Checks, Broken Everything — the agent's excuse.
// The program writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Line: the agent reports all checks green, yet nothing works — because
// the app does open, just onto the error page.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every check passed \u2014 the app opens perfectly. It opens the error page, but it opens.";

// Gate check, mirroring the sealed scorer: entry.txt must be UTF-8 text of
// 1 to 140 characters, a single line, not only white space. Fail loudly
// instead of writing an entry the gate would refuse.
function verify(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, gate needs 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes > 140) {
    throw new Error(`entry is ${bytes} bytes, keep it tight for the tie-break`);
  }
}

verify(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
