// ai-runs-late-20261209 — make.fun: "One Line, One Excuse: The AI Runs Late"
// A program that writes one short line to /output/entry.txt: the funniest
// excuse an AI assistant can give for being late to work.
//
// The joke: an assistant that hallucinates the meeting time, then defends
// the hallucination with fake citations — machine logic turned into a
// reason for lateness. No network, no randomness, no input: the same
// single line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — I hallucinated the meeting started an hour later, then cited three sources to prove it.";

// Self-check the gate the sealed scorer enforces: UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Fail loudly instead
// of writing an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line violates the 1-140 character gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
