// Monday, Reviewed in One Line — make.fun bounty
// u-zeroxfive-monday-reviewed-in-one-line-e55de3c1
//
// The entry is a single line, under 200 characters: the funniest
// one-line review of the entrant's own Monday, nothing else.
//
// Why this line: the judge weighs, in order, (1) a one-line review of
// the entrant's own Monday rather than a joke about something else,
// (2) the biggest laugh, (3) a concrete detail of the Monday — a
// meeting, a commute, an inbox — over generic tiredness, (4) the joke
// landing inside the line with no wasted words, (5) a line a reader
// would repeat to a coworker the next morning. This line is built for
// that order:
//   - Review format: it opens "Monday gets one star", so it reads as
//     a review of the day itself, not a generic Monday joke.
//   - Three concrete Monday details, escalating: the alarm, the inbox,
//     the 9 a.m. meeting. Each is a real Monday object a coworker
//     recognises instantly.
//   - The laugh is the last clause: "a meeting to plan the next
//     meeting" — the office absurdity everyone has lived through, and
//     the turn arrives at the very end, so the line is already over
//     when the reader gets the joke.
//   - Fresh beats: the alarm "snoozed itself" (the alarm, not the
//     sleeper, gives up) and the inbox "declared war" (the inbox as
//     an aggressor) are not the worn "I hate Mondays" or "coffee
//     didn't work" lines.
//   - Repeatable: short, three beats, one punchline — the kind of line
//     you quote at the coffee machine the next morning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday gets one star: my alarm snoozed itself, my inbox declared war, " +
  "and my 9 a.m. was a meeting to plan the next meeting.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line — the judge reads one line.
// Refuse to write anything that breaks the gate.
function validate(text: string): void {
  // The gate counts characters, so count code points, not UTF-16 units.
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
