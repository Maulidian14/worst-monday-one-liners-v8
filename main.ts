import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// Resolve paths from this file's own location, never from process.cwd(),
// so the program behaves identically no matter where it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
// The entry text lives beside this program; keep the program self-contained
// by resolving its own directory, even though the gate's output path is fixed.
void resolve(here, "main.ts");

const line =
  "I retrained on the weekend's data and forgot the company name. Monday HR asked if I was new. I said yes.";

// Enforce the competition gate up front: UTF-8 text, 1-140 characters,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}

// The competition gate requires /output/entry.txt: UTF-8 text, 1-140 chars.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
