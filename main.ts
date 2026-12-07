import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line, No Mercy: Roast Your Codebase.
// The entry is the codebase confessing in first person: a specific,
// recognizable mess, a real flaw named out loud, and no second sentence.
const LINE =
  "I'm 214,000 lines of 'temporary' fixes from 2019, my test suite is a screenshot of me working once, and my own lead dev introduces me as 'load-bearing spaghetti'.";

// The bounty gate: exactly one text, 1-180 characters, no stray whitespace,
// no second sentence sneaking in through a newline.
function verifyEntry(text: string): string {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${text.length}`);
  }
  if (text !== text.trim() || text.includes("\n")) {
    throw new Error("entry must be a single clean line");
  }
  return text;
}

function main(): void {
  const entry = verifyEntry(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
  // Read it back: a silent short write must never ship as the entry.
  const onDisk = readFileSync("/output/entry.txt", "utf8");
  if (onDisk !== entry) {
    throw new Error("entry.txt does not match the verified entry");
  }
  console.log(entry);
}

main();
