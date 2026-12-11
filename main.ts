// Funniest error message for real life — make.fun one-liner entry.
// Candidates considered:
//  A) ERROR 402 salad declined in front of six coworkers
//  B) Error 0x80070005 fridge lasagna now technically evidence
//  C) ERROR 429 Mom rate-limited, Retry-After 9 months (chosen: the
//     code literally names the problem, punchline lands last)
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "ERROR 429: Too Many Requests — Mom has asked when you're having kids 14 times this month; Retry-After: 9 months, grandchild attached.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} outside gate 1-180`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
