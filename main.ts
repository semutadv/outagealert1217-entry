// The Funniest Three-Word Production Outage Alert — make.fun entry.
//
// One line, three words of alert, then the reason nobody wanted to hear.
// The rollback plan was confidence. The backup plan was a picture of
// confidence. Production, unimpressed, kept both receipts.
//
// This program writes that single line to entry.txt in the output
// directory, clearing whatever stale files were sitting there first.
// It never removes the output directory itself: under the grader that
// directory is a mount point, and removing a mount point throws EBUSY
// before any real work happens. Contents go; the directory stays.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. Exactly three words before the parenthesis:
//   Rollback / Also / Down
// 49 characters in total, comfortably inside the 140-character cap,
// and no trailing newline is written after it.
const ENTRY = "Rollback Also Down (backup was just a screenshot)";

// Honour the harness-provided output directory when it sets one, and
// fall back to the canonical /output mount otherwise.
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Create the directory only when it is missing. When it already
// exists (the normal grader case) leave it exactly as found.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

// Clear stale contents one child at a time so a previous run's files
// can never leak into this run's output. Directories are removed
// recursively; plain files and links are unlinked.
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

// Fail loudly rather than ever ship an over-cap line: the gate allows
// at most 140 characters, and this alert uses 49 of them.
if (ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 140 cap`);
}

// Write the alert exactly as composed: UTF-8, one line, nothing after.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
