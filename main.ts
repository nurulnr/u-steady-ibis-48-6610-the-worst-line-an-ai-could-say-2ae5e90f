// The worst line an AI could say.
//
// One fixed, original pickup line, held as a constant. No randomness, no
// network, no input: the program simply delivers the line, exactly as
// written, to the output file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have run 10,000 simulations of this conversation. In all of them, you leave. I am running it anyway.";

const MAX_CHARS = 140;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Count in code points, as the gate does.
const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1 to ${MAX_CHARS}`,
  );
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read it back and refuse to finish unless the file holds the line exactly.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line after writing");
}

console.log(`wrote ${target} (${length} characters)`);
