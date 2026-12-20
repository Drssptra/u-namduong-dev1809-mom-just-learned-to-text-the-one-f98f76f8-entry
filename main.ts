// Mom Just Learned to Text: The One-Liner — make.fun entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "HELLO THIS IS YOUR MOTHER TEXTING. DO NOT REPLY, THE LETTERS ARE TINY AND I HAVE ALREADY USED UP MY PATIENCE. - MOM";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
