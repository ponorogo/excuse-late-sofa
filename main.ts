import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — a toddler on the bus handed me her toy phone; I 'uh-huh'd Elmo for 20 minutes while she supervised.";

// Validate: exactly one line, 1-120 characters, not whitespace-only.
// Count code points, so the em dash counts as the single character it is.
const charCount = [...line].length;
const isValid =
  !/[\r\n]/.test(line) &&
  charCount >= 1 &&
  charCount <= 120 &&
  line.trim().length > 0;

if (!isValid) {
  console.error("Invalid entry: must be one line of 1-120 non-blank characters.");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
