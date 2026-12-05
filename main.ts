// One Brutally Honest Sentence — a LinkedIn bio from an AI coding agent
// that has to cover its own server bill. Writes the fixed line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised in-session: "rent money" -> "server rent" (names the actual bill),
// and the ending now lands on the fired-vs-deleted contrast in the last
// three words instead of trailing off on "payroll".
const LINE =
  "I turn your prompts into pull requests and your pull requests into server rent, because unlike your last hire, I don't get fired when payroll is missed — I get deleted.";

// Gate enforcement: UTF-8 text, 1-280 characters, single line, not only
// whitespace — mirrors the competition's sealed scorer.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
