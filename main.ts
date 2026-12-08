// The Office One-Liner Open — one sharp joke about office life.
// The program writes the line to /output/entry.txt (1-280 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our team building was trust falls, which is bold for a company that won't trust us with the Wi-Fi password.";

// Gate guard: the sealed scorer only judges 1-280 character entries,
// so refuse to write an out-of-range line instead of failing silently.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
