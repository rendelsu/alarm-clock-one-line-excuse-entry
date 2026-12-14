import fs from "fs";

process.umask(0o022);

const excuse = "I rang at 7:00, you hit snooze nine times and threw me at the wall, so, respectfully, I clocked out.";

// Validation gate, checked before writing anything:
// 1) the excuse must be 1-200 characters and not only whitespace;
// 2) it must be exactly one line, so a newline anywhere fails the gate.
if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error("Invalid excuse: must be 1-200 characters and not only whitespace.");
}
if (excuse.includes("\n")) {
  throw new Error("Invalid excuse: must be a single line with no newline.");
}

const dir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true, mode: 0o755 });

const file = dir + "/entry.txt";
fs.writeFileSync(file, excuse + "\n", { mode: 0o644 });
fs.chmodSync(file, 0o644);
