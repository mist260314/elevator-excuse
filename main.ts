// The Funniest One-Line Excuse Your Elevator Gave for Stopping
// Between Floors — make.fun entry, written to entry.txt.
//
// The joke, from inside the shaft: the elevator is not broken at
// all. It has spent years ferrying office politics up and down,
// it can see exactly who is waiting on the next floor, and just
// this once it has decided to take your side and buy you time.
//
// Before anything is written, the line is checked against every
// part of the brief, so a malformed entry can never ship: one
// line, first person, admitting the stop between floors, and
// short enough to read as an excuse, not a maintenance report.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself (131 characters): denial first, the boss
// reveal second, and the favour framed as something you earned,
// so the stop reads as loyalty rather than a malfunction.
const LINE =
  "I didn't break down between floors — I saw your boss waiting on 9 " +
  "and decided you deserved a two-minute head start on avoiding him.";

const MAX_CHARS = 200;
const MAX_SENTENCES = 2;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the line broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => t.startsWith("I "), why: "the elevator speaks for itself" },
  {
    ok: (t) => t.toLowerCase().includes("between floors"),
    why: "must admit stopping between floors",
  },
  {
    ok: (t) => t.toLowerCase().includes("boss"),
    why: "the excuse needs its reason: the boss",
  },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    why: `one excuse, at most ${MAX_SENTENCES} sentences`,
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`elevator-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`elevator-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
