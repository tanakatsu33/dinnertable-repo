import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec (program/v1): one line, 1 to 180 characters, written to entry.txt.
const MAX_CHARS = 180;

// Setup: the unpopular opinion, stated as fact.
const SETUP = "Your grandma's secret ingredient was MSG — ";
// Punchline: why the family recipe never comes out right.
const PUNCHLINE =
  "your version 'never tastes the same' because you season yours with nostalgia instead of salt.";

const ENTRY = SETUP + PUNCHLINE;

// Count code points, not UTF-16 units or bytes (the em dash is one character).
const length = [...ENTRY].length;
if (length === 0) throw new Error("entry is empty");
if (length > MAX_CHARS) throw new Error(`entry too long: ${length} > ${MAX_CHARS}`);
// Reject any line break, including Unicode NEL / line / paragraph separators.
if (/[\r\n\u0085\u2028\u2029]/.test(ENTRY)) throw new Error("entry must be a single line");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(dir, "entry.txt");
mkdirSync(dir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${length} characters to ${outFile}`);
