import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse for Skipping a Meeting.
// One deterministic line: a deadpan excuse — locked in a staring contest
// with the office printer, which is winning.
const LINE =
  "Can't make it — I'm locked in a staring contest with my printer " +
  "and it's winning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
