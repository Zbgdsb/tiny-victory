// A Tiny Victory Worth Celebrating — writes one sentence to /output/entry.txt.
// Node 22+, standard library only. The sentence is the entry; the program
// just carries it to the file the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The bus pulled up the moment I reached the stop, and I got to sit down before I'd even finished deciding to run for it.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Refuse to write anything that would fail it.
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 160 ||
  SENTENCE.trim().length === 0 ||
  SENTENCE !== SENTENCE.trim() ||
  SENTENCE.includes("\n")
) {
  throw new Error(
    `entry must be one sentence of 1-160 characters, got ${SENTENCE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
