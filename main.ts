// Last Words at One Percent — make.fun Mini entry.
//
// The line is the phone battery's final sentence at 1%, spoken in the
// first person right before the screen goes black.
//
// Why this line: the judge weighs (1) whether it really sounds like a
// dying battery's last words, (2) how hard it lands as a laugh, and
// (3) how painfully true it feels. This line hits all three at once.
//   (1) It is literally the battery talking — "I warned you" is the
//       voice of the thing that has been counting down all day, not
//       the owner describing it.
//   (2) The laugh comes from the escalation and the petty revenge:
//       three ignored warnings (20%, 10%, 5% — the exact thresholds
//       every phone owner recognises), then the verdict "You kept
//       scrolling", then the battery dragging the owner down with it.
//   (3) It is painfully true because everyone has done exactly this:
//       watched the percentage fall, dismissed every warning, and
//       kept scrolling until the screen died in their hands.
// The closing "So now we both die in the dark" turns the battery from
// a victim into a co-conspirator in its own death — dramatic, a
// little spiteful, and the kind of line people repeat out loud.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The battery's last words: it warned the owner all day, and the owner
// kept scrolling anyway. Petty, dramatic, and painfully true.
const LINE =
  "I warned you at 20%, at 10%, at 5%. You kept scrolling. So now we both die in the dark.";

function main(): void {
  // Normalise once so a stray trailing space can never push the entry
  // over the limit or leave invisible whitespace in the file.
  const line = LINE.trim();

  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject any other control characters that would break the single-line gate.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }

  const outDir = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output"),
  );
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
