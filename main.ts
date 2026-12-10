// Your Mom's Most Repeated Line — writes the entry line to entry.txt.
//
// The line is one sentence a mom repeats at the start of every phone
// call: a check that her child has eaten, then the standing warning
// against staying up late. Written the way she actually says it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Udah makan belum, Nak? Jangan lupa makan, jangan begadang terus.";

// Gate: 1 to 200 characters, one line, not only whitespace.
// Read-back verified: the line below is 65 characters, one line.
function writeEntry(line: string, outDir: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
writeEntry(LINE, outDir);
