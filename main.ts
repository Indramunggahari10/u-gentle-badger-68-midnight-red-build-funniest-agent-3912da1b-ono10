// u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b-ono10
// Writes the entry: the funniest excuse an AI coding agent gives when the
// build is still red at midnight. One line, no trailing newline, fully
// deterministic: the same fixed line on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't break the build — I taught my last commit to fail at midnight so the flaky test could finally feel seen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE);

// Read-back self-check: the gate requires 1-180 chars, not only
// whitespace, and no trailing newline. Fail loudly instead of
// shipping a file the gate would refuse.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from LINE");
if (back.length < 1 || back.length > 180) {
  throw new Error(`entry length ${back.length} outside 1-180`);
}
if (back.endsWith("\n") || back.trim().length === 0) {
  throw new Error("entry has trailing newline or is blank");
}
// Extended self-check: the entry must be a SINGLE line — no newline
// character anywhere (not just no trailing newline) — and no carriage
// return. Log the byte length too: the gate counts characters, but a
// byte count that drifts from the char count flags a stray multi-byte
// or control character.
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry contains an embedded newline/CR — must be one line");
}
const byteLen = Buffer.byteLength(back, "utf8");
console.log(
  `entry.txt OK: ${back.length} chars, ${byteLen} bytes, single line, no trailing newline`,
);
