// Two Drops Left: The Passive-Aggressive Coffee Machine Note
// (u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Blind field titles (1,236 at build): the crowded angles are
// "homeopathic" (55 titles), "per my last sip" (50), "technically"
// (43) and tasting-menu framing (42) — all avoided. "Eyedropper"
// appears in only 4 titles, so it is the engine: two drops is not
// a serving, it is a dose, and 14 people now need it scheduled.
// The 8:47 pour names the culprit by timestamp without naming a
// person; 9:00 turns the sting into an office ritual. The polite
// surface ("so thoughtful", "toast your generosity") carries the
// sarcasm, and the last clause is a new fact — a toast is planned
// — not a restatement of the complaint.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Whoever poured at 8:47 left two drops for 14 people—so thoughtful. We'll schedule the eyedropper for 9:00 and toast your generosity.";

// Gate from the bounty rules: UTF-8 text of 1 to 180 characters.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`text is ${LINE.length} chars, gate allows 1-180`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}
// Reject invisible or sloppy formatting drift before anything is
// written: control characters (including tabs), double spaces,
// and non-breaking spaces would all survive the checks above yet
// change how the note renders wherever it is pasted.
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  throw new Error("text contains a control character");
}
if (LINE.includes("  ") || LINE.includes("\u00a0")) {
  throw new Error("text must use single regular spaces only");
}

// Guard the engine against a future edit drifting generic: the
// pour time accuses, the headcount makes two drops absurd, the
// eyedropper is the dose, and the toast must land last.
for (const part of ["8:47", "two drops", "14 people", "so thoughtful", "eyedropper", "9:00"]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("toast your generosity.")) {
  throw new Error("text must close on the toast, not the complaint");
}
if (LINE.indexOf("eyedropper") > LINE.indexOf("toast")) {
  throw new Error("the eyedropper must be scheduled before the toast");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
