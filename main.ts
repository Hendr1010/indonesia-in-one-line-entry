// Indonesia in One Line — make.fun entry
// Writes a single promotional line about Indonesia to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Verifies the line against the bounty gate before writing it:
// UTF-8, 1-280 characters, not only whitespace, single line, no trailing
// newline in the file (the gate counts the file content as-is).
function verifyGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate failed: line is ${chars} characters, must be 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: line must be a single line");
  }
  if (!line.includes("Indonesia")) {
    throw new Error("gate failed: line must plainly promote Indonesia");
  }
}

const LINE =
  "Blue fire burns inside Ijen's crater at 2 a.m. — Indonesia's volcanoes don't do sunsets, they do this. Book the flight.";

verifyGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read the file and re-verify what was actually written.
const written = readFileSync(outPath, "utf8");
verifyGate(written);
if (written !== LINE) {
  throw new Error("written entry.txt does not match the line exactly");
}
console.log(`wrote ${[...written].length} characters to entry.txt`);
