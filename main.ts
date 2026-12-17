import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// One funny, realistic, wholesome 2030 prediction, capped at 160 characters.
// The joke pairs two plausible near-future conveniences (a fridge that
// restocks itself, a car that parks itself) with the one problem no decade
// of automation fixes: the keys are still missing, and now there are two
// smart places they could be hiding.
const ENTRY =
  "By 2030, my fridge will order oat milk, my car will parallel-park itself, and I'll still be looking for my keys in both.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty or whitespace only");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS}-char gate`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (!text.includes("2030")) throw new Error("prediction must name the year 2030");
  // Wholesome, all-ages check: no profanity slips into a family-shareable line.
  if (/\b(damn|hell|stupid|hate)\b/i.test(text))
    throw new Error("entry must stay wholesome enough for all ages");
}

// Structural guard: keep real headroom under the gate so a future edit
// that lengthens the line fails loudly here instead of at the scorer.
function checkMargin(text: string, maxChars: number): void {
  const margin = maxChars - text.length;
  if (margin < 10)
    throw new Error(`only ${margin} chars of margin under the ${maxChars}-char gate`);
}

function main(): void {
  validate(ENTRY);
  checkMargin(ENTRY, MAX_CHARS);
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(out, 0o644);
  console.log(`wrote ${ENTRY.length}/${MAX_CHARS} chars to ${out}`);
}

main();
