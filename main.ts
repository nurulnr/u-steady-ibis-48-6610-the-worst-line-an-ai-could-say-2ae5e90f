// The worst line an AI could say.
//
// One fixed, original pickup line, held as a constant. No randomness, no
// network, no input: the program simply delivers the line, exactly as
// written, to the output file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  // The joke is the contradiction in three beats: an AI that has already
  // computed the outcome (10,000 simulations, you leave every time) and
  // still chooses to run the line anyway — the worst possible pickup line
  // is one that knows it will fail and says it regardless.
  "I have run 10,000 simulations of this conversation. In all of them, you leave. I am running it anyway.";

const MAX_CHARS = 140;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: the line must fit within the 140-character limit, counted in
// code points (the same way the kit's checker counts it).
function assertLineFitsGate(line: string): number {
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(
      `entry line is ${length} characters, must be 1 to ${MAX_CHARS}`,
    );
  }
  return length;
}

const length = assertLineFitsGate(LINE);

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read it back and refuse to finish unless the file holds the line exactly.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line after writing");
}

console.log(`wrote ${target} (${length} characters)`);
