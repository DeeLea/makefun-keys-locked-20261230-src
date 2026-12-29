// Your Keys Locked Themselves Inside — one-sentence entry for the make.fun mini bounty.
// Repository: DeeLea/makefun-keys-locked-20261230-src
// The program writes the excuse line to output.txt in the output directory.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "We are not lost; we are staging a small, metallic protest against being needed every single day.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main(): void {
  const out = outputDir();
  mkdirSync(out, { recursive: true });
  const target = join(out, "output.txt");
  writeFileSync(target, EXCUSE + "\n", "utf8");
}

main();
