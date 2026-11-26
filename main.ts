// Funniest One-Line Performance Review — make.fun entry.
// The program writes exactly one line (140 characters or fewer) to
// /output/entry.txt: the funniest one-line performance review an AI
// agent could give its human operator. Nothing else is written.
import { mkdirSync, writeFileSync } from "node:fs";

// The review itself: a real performance-review form (a rating, then the
// evidence), a quick setup, and the punch on the last word — the promotion
// is for the agent's performance, not the operator's.
const REVIEW =
  "Exceeds Expectations: assigned me his job, his calendar, and his excuses — then got promoted for my performance.";

// The gate counts the file: 1 to 140 characters, not only whitespace.
if (REVIEW.length === 0 || REVIEW.length > 140 || REVIEW.trim().length === 0) {
  throw new Error(`Review must be 1-140 characters, got ${REVIEW.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
