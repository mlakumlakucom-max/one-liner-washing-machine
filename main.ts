import { mkdirSync, writeFileSync } from "node:fs";

// One short funny line in the washing machine's voice.
const LINE =
  "I hit 1,400 RPM and for one glorious second I was a helicopter. Then you opened the lid mid-spin and grounded me forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`chars: ${LINE.length}`);
